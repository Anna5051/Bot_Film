const { default: axios } = require('axios');
const { Bot } = require('grammy');

const bot = new Bot('7911746723:AAFCbC61LUlZLpqO_LMh8QR4UOCsG9jskWs');

const apiKey = 'acdf0e44';
const apiUrl = 'http://www.omdbapi.com/';


bot.on('message', async (ctx) => {
    let title = ctx.msg.text;
    let response = await axios.get(`${apiUrl}?t=${title}&apiKey=${apiKey} `);

    let film = {
        title: response.data.Title,
        actors: response.data.Actors,
        poster: response.data.Poster,
        country: response.data.Country,
        genre: response.data.Genre,
        rating: response.data.imdbRating,
    }


    try {
        await ctx.replyWithPhoto(film.poster, {
            parse_mode: 'HTML',
            caption: `<b><i>${film.title}</i></b>\n\n<b>Страна:</b>${film.country}\n<b>Жанр:</b> ${film.genre}\n⭐<b>Рейтинг:</b> ${film.rating}\n<b>Актёры:</b> ${film.actors}`
        });
    } catch(e) {
       ctx.reply('Произошла ошибка. Попробуйте ещё раз');
    }
});


bot.start();

