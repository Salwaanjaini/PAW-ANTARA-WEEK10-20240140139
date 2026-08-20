const { askGemini } = require('../services/gemini.service');
const { ChatHistory } = require('../models');
const sendResponse = require('../utils/response');

/**
 * Ambil ID session browser yang dikelola express-session.
 * Session dipakai untuk memastikan user hanya bisa membaca riwayatnya sendiri.
 */
function getSessionId(req) {
  // Menyentuh session membuat express-session menyimpan cookie ketika diperlukan.
  if (req.session) {
    req.session.chatStarted = true;
  }

  return req.sessionID;
}

function isHistoryConsent(body) {
  return Boolean(
    body.saveHistory ??
    body.save_history ??
    body.isSaveHistory ??
    body.consent ??
    body.agree ??
    false
  );
}

/**
 * POST /api/chat
 * Mengirim pesan ke Gemini.
 * Jika user menyetujui penyimpanan, satu pasangan user + bot disimpan.
 */
async function chat(req, res) {
  try {
    const { message } = req.body;
    const saveHistory = isHistoryConsent(req.body);

    const reply = await askGemini(message);

    let history = null;

    if (saveHistory) {
      const sessionId = getSessionId(req);

      history = await ChatHistory.create({
        sessionId,
        userMessage: message,
        botResponse: reply,
        isSaved: true,
      });
    }

    return sendResponse(res, {
      code: 200,
      success: true,
      message: 'Berhasil dapat balasan',
      data: {
        reply,
        historySaved: Boolean(history),
        history,
      },
    });
  } catch (err) {
    console.error('Gemini/chat error:', err);
    return sendResponse(res, {
      code: 500,
      success: false,
      message: 'Gagal menghubungi AI, coba lagi nanti',
    });
  }
}

/**
 * POST /api/chat/history
 * CREATE: menyimpan satu pasangan pesan user + balasan bot.
 * Penyimpanan hanya boleh dilakukan jika user memberi consent.
 */
async function createHistory(req, res) {
  try {
    const { message, userMessage, reply, botResponse } = req.body;
    const inputUserMessage = message || userMessage;
    const inputBotResponse = reply || botResponse;
    const saveHistory = isHistoryConsent(req.body);

    if (!saveHistory) {
      return sendResponse(res, {
        code: 400,
        success: false,
        message: 'Penyimpanan riwayat tidak disetujui oleh user',
      });
    }

    if (!inputUserMessage || !inputBotResponse) {
      return sendResponse(res, {
        code: 400,
        success: false,
        message: 'message dan reply wajib diisi',
      });
    }

    const sessionId = getSessionId(req);

    const history = await ChatHistory.create({
      sessionId,
      userMessage: inputUserMessage,
      botResponse: inputBotResponse,
      isSaved: true,
    });

    return sendResponse(res, {
      code: 201,
      success: true,
      message: 'Riwayat percakapan berhasil disimpan',
      data: history,
    });
  } catch (err) {
    console.error('Create history error:', err);
    return sendResponse(res, {
      code: 500,
      success: false,
      message: 'Gagal menyimpan riwayat percakapan',
    });
  }
}

/**
 * GET /api/chat/history
 * READ: menampilkan riwayat milik session browser saat ini saja.
 */
async function getHistory(req, res) {
  try {
    const sessionId = getSessionId(req);

    const histories = await ChatHistory.findAll({
      where: {
        sessionId,
        isSaved: true,
      },
      order: [['createdAt', 'ASC']],
    });

    return sendResponse(res, {
      code: 200,
      success: true,
      message: 'Berhasil mengambil riwayat percakapan',
      data: histories,
    });
  } catch (err) {
    console.error('Get history error:', err);
    return sendResponse(res, {
      code: 500,
      success: false,
      message: 'Gagal mengambil riwayat percakapan',
    });
  }
}

module.exports = {
  chat,
  createHistory,
  getHistory,
};
