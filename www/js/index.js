var inverted_sort = false;
var times = [];

/**
 * Result sorters.
 */
const sorters = {
    brand: function (a, b) {
        return a.brand.localeCompare(b.brand) * inverted_sort;
    },
    car: function (a, b) {
        let a_car = a.car ? a.car : '';
        let b_car = b.car ? b.car : '';
        return a_car.localeCompare(b_car) * inverted_sort;
    },
    edition: function (a, b) {
        return (a.edition - b.edition) * inverted_sort;
    },
    name: function (a, b) {
        return a.name.localeCompare(b.name) * inverted_sort;
    },
    time: function (a, b) {
        let a_time = strToMilli(a.time);
        let b_time = strToMilli(b.time);
        return (a_time - b_time) * inverted_sort;
    },
    year: function (a, b) {
        let a_year = a.year ? a.year : 0;
        let b_year = b.year ? b.year : 0;
        return (a_year - b_year) * inverted_sort;
    }
};

/**
 * Filter only the best result of each driver/car.
 */
function filterBestTimes() {
    let bests = {};
    for (let index in times) {
        let entry = times[index];
        let key = entry.name + entry.brand + entry.car + entry.year;
        let best = bests[key]
        if (!best || 0 < sorters.time(entry, best)) {
            bests[key] = index;
        }
    }
    return times.filter(function (entry, index) {
        return index == bests[entry.name + entry.brand + entry.car + entry.year];
    });
}

function filter() {
    let filters = {
        brand: $('input[name="brand_filter"]').val(),
        car: $('input[name="car_filter"]').val(),
        edition: $('select[name="edition_filter"]').val(),
        name: $('input[name="name_filter"]').val(),
        year: $('input[name="year_filter"]').val()
    };

    let rows = $('#content>.row');
    for (let row of rows) {
        row = $(row)
        let entry = row.data('entry');
        let valid = true;

        valid &= filters.brand ? 0 <= entry.brand.toUpperCase().indexOf(filters.brand.toUpperCase()) : true;
        valid &= filters.car ? 0 <= (entry.car ? entry.car : '').toUpperCase().indexOf(filters.car.toUpperCase()) : true;
        valid &= filters.edition ? 0 <= entry.edition.toString().toUpperCase().indexOf(filters.edition.toUpperCase()) : true;
        valid &= filters.name ? 0 <= entry.name.toUpperCase().indexOf(filters.name.toUpperCase()) : true;
        valid &= filters.year ? 0 <= (entry.year ? entry.year.toString() : '').toUpperCase().indexOf(filters.year.toUpperCase()) : true;

        row.toggleClass('d-none', !valid);
    }
}

function getEntryRef(entry) {
    return ' <a href="' + encodeURI('pages/entry.html?brand=' + entry.brand + '&car=' + entry.car + '&name=' + entry.name + '&year=' + entry.year) + '"><i class="fas fa-chart-line"></i></a>';
}

function getVideosRef(entry) {
    if (entry.video) {
        return ' <a href="' + encodeURI('pages/videos.html?brand=' + entry.brand + '&car=' + entry.car + '&name=' + entry.name + '&year=' + entry.year) + '"><i class="fas fa-film"></i></a>';
    } else {
        return '';
    }
}

function sort(elem) {
    let col = $(elem);
    let sorted = $('#best').is(':checked') ? filterBestTimes() : times;

    inverted_sort = col.hasClass('inverted') ? -1 : 1;
    if (0 == col.text().indexOf('Ano')) {
        sorted = sorted.sort(sorters.year);
    } else if (0 == col.text().indexOf('Carro')) {
        sorted = sorted.sort(sorters.car);
    } else if (0 == col.text().indexOf('Edição')) {
        sorted = sorted.sort(sorters.edition);
    } else if (0 == col.text().indexOf('Marca')) {
        sorted = sorted.sort(sorters.brand);
    } else if (0 == col.text().indexOf('Piloto')) {
        sorted = sorted.sort(sorters.name);
    } else if (0 == col.text().indexOf('Tempo')) {
        sorted = sorted.sort(sorters.time);
    }

    updateTable(sorted);
    filter();
}

function toggleFilter() {
    $('#filter-row').slideToggle('slow', function () {
        let toggler = $('#filter-toggler')
        if (!toggler.is(':visible')) {
            toggler = $('#filter-toggler-mb');
        }
        if ($('#filter-row').is(':visible')) {
            toggler.html(toggler.html().replace('down', 'up'));
        } else {
            toggler.html(toggler.html().replace('up', 'down'));
            $('input:text').val('');
            $('select').val('');
            filter();
        }
    })
}

function toggleSort(elem, toggle_inverted = true) {
    let col = elem ? $(elem) : $('.sort:contains("Tempo")');
    if (col.hasClass('sorted')) {
        if (toggle_inverted) {
            col.toggleClass('inverted');
        }
    } else {
        $('.inverted').removeClass('inverted');
        $('.sorted').removeClass('sorted');
        col.addClass('sorted');
    }

    let cols = $('.header.row>.sort');
    for (let col2 of cols) {
        col2 = $(col2);
        if (col2.hasClass('sorted')) {
            col2.html(col2.text() + ' ' + (col2.hasClass('inverted') ? '<i class="fas fa-angle-down"></i>' : '<i class="fas fa-angle-up"></i>'));
        } else {
            col2.html(col2.text());
        }
    }

    sort(elem);
}

function updateTable(sorted) {
    let board = $('#content');
    board.empty();
    for (let index = 0; index < sorted.length; index++) {
        let entry = sorted[index];

        let link = getEntryRef(entry);
        let videos = getVideosRef(entry);
        let mb = entry.name + ' (' + entry.brand + (entry.car ? ' ' + entry.car : '') + (entry.year ? ' - ' + entry.year : '') + ')';
        const editionHref = '<a href="' + encodeURI('pages/editions.html#edition-' + entry.edition) + '">' + entry.edition + 'ª</a>';
        let row = $('<div class="row">').addClass(index < 3 ? 'orange' : 'green');

        row.append($('<div class="col-md-1 col-2">').text((index + 1).toString()));
        row.append($('<div class="col-md-1 d-none d-md-block">').text(entry.brand));
        row.append($('<div class="col-md-2 d-none d-md-block">').text(entry.car ? entry.car : '-'));
        row.append($('<div class="col-md-1 d-none d-md-block">').text(entry.year ? entry.year : '-'));
        row.append($('<div class="col-md-4 d-none d-md-block">').html(entry.name + link + videos));
        row.append($('<div class="col-10 d-md-none">').html(mb + link + videos));
        row.append($('<div class="col-md-2 text-right">').text(entry.time ? entry.time : '-'));
        row.append($('<div class="col-md-1 d-none d-md-block">').html(editionHref));

        row.data('entry', entry);
        board.append(row);
    }
}

/**
 * Load the results.
 */
$(document).ready(function () {
    $.getJSON(getUrl() + '/result', function (data) {
        times = data._items;
        $('#brands').text([... new Set(times.map(entry => entry.brand))].length + ' Marcas');
        $('#cars').text([... new Set(times.map(entry => entry.car))].length + ' Carros');
        $('#drivers').text([... new Set(times.map(entry => entry.name))].length + ' Pilotos');
        $('#editions').text([... new Set(times.map(entry => entry.edition))].length + ' Edições');
        $('#entries').text(times.length + ' Inscrições');
        toggleFilter();
        toggleSort($('.sort:contains("Tempo")'));

        $.getJSON(getUrl() + '/edition', function (data) {
            const editions = data._items.sort((a, b) => {
                return a.edition - b.edition;
            });
            
            new Chart($('#chart-time')[0].getContext('2d'), {
                type: 'line',
                data: {
                    datasets: [
                        {
                            backgroundColor: '#f67e00',
                            borderColor: '#f67e00',
                            data: editions.map(function (edition) {
                                const editionTimes = times.filter(function (entry) { return entry.edition == edition.edition && null != entry.time && 0 == entry.time.indexOf('1:'); });
                                if (0 < editionTimes.length) {
                                    const sum = editionTimes.reduce(function (accumulator, entry) { return accumulator + strToMilli(entry.time); }, 0);
                                    return Math.floor(sum / editionTimes.length);
                                } else {
                                    return 0;
                                }
                            }),
                            fill: false,
                            label: 'Tempo médio',
                            yAxisID: 'yaxis1'
                        },
                        {
                            backgroundColor: '#1fcbb1',
                            borderColor: '#1fcbb1',
                            data: editions.map(function (edition) { return (edition['temp-max'] + edition['temp-min']) / 2; }),
                            fill: false,
                            label: 'Temperatura média',
                            yAxisID: 'yaxis2'
                        }
                    ],
                    labels: editions.map(function (edition) { return edition.edition + 'ª Edição'; }),
                },
                options: {
                    responsive: true,
                    legend: {
                        labels: {
                            fontColor: '#ffffff'
                        },
                    },
                    scales: {
                        xAxes: [
                            {
                                display: true,
                                gridLines: {
                                    display: false
                                },
                                ticks: {
                                    fontColor: '#ffffff',
                                }
                            }
                        ],
                        yAxes: [
                            {
                                display: true,
                                gridLines: {
                                    display: true,
                                    color: '#333333'
                                },
                                id: 'yaxis1',
                                position: 'left',
                                ticks: {
                                    callback: function (value, index, values) {
                                        return milliToStr(value, '-');
                                    },
                                    fontColor: '#f67e00',
                                },
                                type: 'linear'
                            },
                            {
                                display: true,
                                gridLines: {
                                    display: false
                                },
                                id: 'yaxis2',
                                position: 'right',
                                ticks: {
                                    callback: function (value, index, values) {
                                        return value + 'ºC';
                                    },
                                    fontColor: '#1fcbb1',
                                },
                                type: 'linear'
                            }
                        ]
                    },
                    stacked: false,
                    title: {
                        display: false
                    },
                    tooltips: {
                        callbacks: {
                            beforeBody: function (items, data) {
                                let edition = editions.find(function (edition) { return (items[0].index + 1) == edition.edition; });
                                return 'Data: ' + edition.date;
                            },
                            label: function (item, data) {
                                let dataset = data.datasets[item.datasetIndex];
                                if (0 == item.datasetIndex) {
                                    return dataset.label + ': ' + milliToStr(dataset.data[item.index]);
                                } else {
                                    let edition = editions.find(function (edition) { return (item.index + 1) == edition.edition });
                                    let temp = edition['temp-min'] + '-' + edition['temp-max'];
                                    return 'Temperatura: ' + temp + 'ºC';
                                }
                            }
                        },
                        intersect: false,
                        mode: 'index',
                        position: 'average'
                    }
                }
            });

            new Chart($('#chart-stat')[0].getContext('2d'), {
                type: 'line',
                data: {
                    datasets: [
                        {
                            backgroundColor: '#f67e00',
                            borderColor: '#f67e00',
                            data: editions.map(function (edition) {
                                const editionTimes = times.filter(function (entry) { return entry.edition == edition.edition && null != entry.car; });
                                return [... new Set(editionTimes.map(entry => entry.car))].length;
                            }),
                            fill: false,
                            label: 'Carros',
                            yAxisID: 'yaxis1'
                        },
                        {
                            backgroundColor: '#1fcbb1',
                            borderColor: '#1fcbb1',
                            data: editions.map(function (edition) {
                                const editionTimes = times.filter(function (entry) { return entry.edition == edition.edition; });
                                return [... new Set(editionTimes.map(entry => entry.brand))].length;
                            }),
                            fill: false,
                            label: 'Marcas',
                            yAxisID: 'yaxis2'
                        }
                    ],
                    labels: editions.map(function (edition) { return edition.edition + 'ª Edição'; }),
                },
                options: {
                    responsive: true,
                    legend: {
                        labels: {
                            fontColor: '#ffffff'
                        },
                    },
                    scales: {
                        xAxes: [
                            {
                                display: true,
                                gridLines: {
                                    display: false
                                },
                                ticks: {
                                    fontColor: '#ffffff',
                                }
                            }
                        ],
                        yAxes: [
                            {
                                display: true,
                                gridLines: {
                                    display: true,
                                    color: '#333333'
                                },
                                id: 'yaxis1',
                                position: 'left',
                                ticks: {
                                    fontColor: '#f67e00',
                                },
                                type: 'linear'
                            },
                            {
                                display: true,
                                gridLines: {
                                    display: false
                                },
                                id: 'yaxis2',
                                position: 'right',
                                ticks: {
                                    fontColor: '#1fcbb1',
                                },
                                type: 'linear'
                            }
                        ]
                    },
                    stacked: false,
                    title: {
                        display: false
                    },
                    tooltips: {
                        callbacks: {
                            beforeBody: function (items, data) {
                                let edition = editions.find(function (edition) { return (items[0].index + 1) == edition.edition; });
                                return 'Data: ' + edition.date;
                            }
                        },
                        intersect: false,
                        mode: 'index',
                        position: 'average'
                    }
                }
            });
        });
    });
});