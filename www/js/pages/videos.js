const params = (new URL(document.location)).searchParams;

const entry = {
    brand: params.get('brand'),
    car: params.get('car'),
    name: params.get('name'),
    year: params.get('year')
}
entry.car = 'null' == entry.car ? null : entry.car;
entry.year = 'null' == entry.year ? null : entry.year;

function getEntries(entry, times) {
    return times.filter(function (entryTime) {
        return entry.brand == entryTime.brand && entry.car == entryTime.car && entry.name == entryTime.name && entry.year == entryTime.year;
    });
}
/**
 * Load the results.
 */
$(document).ready(function () {
    $('#car').html('<small>' + entry.brand + (entry.car ? ' ' + entry.car : '') + (entry.year ? ' ' + entry.year : '') + '</small>');
    $('#driver').text(entry.name);

    $.getJSON('../data/results.json?nocache=' + (new Date().getTime()), function (data) {
        const entries = getEntries(entry, data);
        $.getJSON('../data/editions.json?nocache=' + (new Date().getTime()), function (data) {
            const editions = data;

            const videos = $('#videos').empty();
            for (const entry of entries) {
                const edition = editions.find(function (edition) { return entry.edition == edition.edition; });
                if (entry.video) {
                    const row = $('<div>').addClass('green mt-5 text-center');
                    row.append($('<h3>' + entry.edition + 'ª Edição - ' + entry.time + '</h3>'));
                    const weather = (edition.clouds ? ['cloud'] : []).concat([edition.light ? 'sun' : 'moon']).concat(edition.rain ? ['rain'] : []);
                    row.append($('<h4 class="orange">' + edition['temp-min'] + 'Cº - ' + edition['temp-max'] + 'Cº <i class="fas fa-' + weather.join('-') + '"></i></h4>'));

                    if (0 < entry.video.indexOf('youtube')) {
                        const wrapper = $('<div>').addClass('yt-video');
                        const video = $('<iframe>').attr('frameborder', '0').attr('height', '480').attr('type', 'text').attr('width', '853');
                        const url = 'https://www.youtube.com/embed/' + entry.video.substring(entry.video.indexOf('v=') + 2);
                        video.attr('src', url + '?autoplay=0&origin=http://albertowd.com.br/hotlap');
                        row.append(wrapper.append(video));
                    }
                    videos.append(row);
                }
            }
        });
    });
});