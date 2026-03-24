export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  const { bot } = req.query;

  const tokens = {
    bot1: process.env.BOT1_TOKEN,
    bot2: process.env.BOT2_TOKEN,
    bot3: process.env.BOT3_TOKEN,
    bot4: process.env.BOT4_TOKEN,
    bot5: process.env.BOT5_TOKEN,
    bot6: process.env.BOT6_TOKEN,
    bot7: process.env.BOT7_TOKEN,
    bot8: process.env.BOT8_TOKEN,
  };

  const token = tokens[bot];
  if (!token) return res.status(400).send("Invalid bot");

  const body = req.body;
  const message = body.message;
  if (!message) return res.status(200).send("no message");

  const chatId = message.chat.id;

  const send = async (method, data) => {
    await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  try {
    if (message.text) {
      await send("sendMessage", {
        chat_id: chatId,
        text: message.text,
      });
    }

    else if (message.photo) {
      const fileId = message.photo.at(-1).file_id;
      await send("sendPhoto", {
        chat_id: chatId,
        photo: fileId,
        caption: message.caption || "",
      });
    }

    else if (message.video) {
      await send("sendVideo", {
        chat_id: chatId,
        video: message.video.file_id,
        caption: message.caption || "",
      });
    }

    else if (message.document) {
      await send("sendDocument", {
        chat_id: chatId,
        document: message.document.file_id,
        caption: message.caption || "",
      });
    }

    else if (message.audio) {
      await send("sendAudio", {
        chat_id: chatId,
        audio: message.audio.file_id,
        caption: message.caption || "",
      });
    }

    else if (message.voice) {
      await send("sendVoice", {
        chat_id: chatId,
        voice: message.voice.file_id,
      });
    }

    else if (message.video_note) {
      await send("sendVideoNote", {
        chat_id: chatId,
        video_note: message.video_note.file_id,
      });
    }

    else if (message.sticker) {
      await send("sendSticker", {
        chat_id: chatId,
        sticker: message.sticker.file_id,
      });
    }

    else if (message.animation) {
      await send("sendAnimation", {
        chat_id: chatId,
        animation: message.animation.file_id,
        caption: message.caption || "",
      });
    }

  } catch (e) {
    console.error(e);
  }

  return res.status(200).send("ok");
}
