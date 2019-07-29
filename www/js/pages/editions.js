/**
 * Load the results.
 */
$(document).ready(function () {
    $.getJSON(getUrl() + '/result', function (data) {
        const entries = data._items;

        $.getJSON(getUrl() + '/edition', function (data) {
            const editions = data._items.sort((a, b) => {
                return b.edition - a.edition;
            });

            const edDiv = $('#editions').empty();

            for (const edition of editions) {
                const insc = entries.reduce((total, entry) => total += (entry.edition == edition.edition ? 1 : 0), 0);

                const div = $('<div>').addClass('green mt-5 text-center').attr('id', 'edition-' + edition.edition);
                div.append($('<h3>' + edition.edition + 'ª Edição - ' + edition.time + '</h3>'));

                const imgDiv = $('<div>').addClass('col-12 col-md-6 mt-5');
                const img = $('<img>').addClass('track w-100').attr('alt', 'Foto da edição');
                img.attr('onerror', 'javascript:this.src="../img/editions/edition.jpg"');
                img.attr('src', '../img/editions/' + edition.edition + '.jpg');
                imgDiv.append(img);

                const specDiv = $('<div>').addClass('col-12 col-md-6 mt-5 text-left');
                const title = $('<h4>').addClass('green').text(edition.edition + 'º Edição');
                const row = $('<div>').addClass('orange row text-center');
                row.append($('<div class="col"><i class="' + (edition.clouds ? '' : 'grey ') + 'fas fa-cloud"></i></div>'));
                row.append($('<div class="col">' + (edition.light ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>') + '</div>'));
                row.append($('<div class="col"><i class="' + (edition.rain ? '' : 'grey ') + 'fas fa-tint"></i></div>'));
                row.append($('<div class="col"><i class="' + (edition.snow ? '' : 'grey ') + 'fas fa-snowflake"></i></div>'));
                row.append($('<div class="col">' + (edition.bugs ? ' <img src="../img/icons/mosquito.png"></img>' : '') + '</div>'));
                specDiv.append(title);
                specDiv.append($('<h5>').text('Inscrições: ' + insc));
                specDiv.append($('<h5>').text('Temperatura: ' + edition['temp-min'] + ' - ' + edition['temp-max'] + 'Cº'));
                specDiv.append($('<h5>').text('Tempo:'));
                specDiv.append(row);
                
                edDiv.append($('<div>').addClass('row').append(imgDiv).append(specDiv));
            }
        });
    });
});