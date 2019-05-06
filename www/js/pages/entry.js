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

function getTimes(entries) {
    return entries.map(function (entry) { return strToMilli(entry.time); });
}

function getVideosRef(entry) {
    return encodeURI('videos.html?brand=' + entry.brand + '&car=' + entry.car + '&name=' + entry.name + '&year=' + entry.year);
}

/**
 * Load the results.
 */
$(document).ready(function () {
    let img = entry.name.toLowerCase() + ' ' + entry.brand.toLowerCase() + ' ' + entry.car.toLowerCase() + ' ' + entry.year;
    $('#car').text(entry.brand + (entry.car ? ' ' + entry.car : '') + (entry.year ? ' ' + entry.year : ''));
    $('#car-img').attr('src', '../img/entries/' + img + '.jpg');
    $('#driver').text(entry.name);

    const cacheTimeout = Math.floor(new Date().getTime() / 600000);
    $.getJSON(getUrl() + '/result?nocache=' + cacheTimeout, function (data) {
        const entries = getEntries(entry, data._items);
        const times = getTimes(entries);

        $('#videos').toggleClass('d-none', !entries.reduce(function (hasVideo, entry) { return hasVideo || null != entry.video }, false)).attr('href', getVideosRef(entry));
        $('#best').text(milliToStr(times.reduce(function (accumulator, entryTime) { return accumulator < entryTime ? accumulator : entryTime; }, 9999999)));
        $('#editions').text(entries.map(function (entry) { return entry.edition + 'ª'; }).join(', '));

        $.getJSON(getUrl() + '/edition?nocache=' + cacheTimeout, function (data) {
            const editions = data._items.sort((a, b) => {
                return a.edition - b.edition;
            });

            const temps = entries.map(function (entry) {
                const edition = editions.find(function (edition) { return entry.edition == edition.edition; })
                return (edition['temp-max'] + edition['temp-min']) / 2;
            });

            new Chart($('#chart')[0].getContext('2d'), {
                type: 'line',
                data: {
                    datasets: [
                        {
                            backgroundColor: '#f67e00',
                            borderColor: '#f67e00',
                            data: 1 < times.length ? times : [null].concat(times).concat([null]),
                            fill: false,
                            label: 'Tempo da volta',
                            yAxisID: 'yaxis1'
                        },
                        {
                            backgroundColor: '#1fcbb1',
                            borderColor: '#1fcbb1',
                            data: 1 < times.length ? temps : [null].concat(temps).concat([null]),
                            fill: false,
                            label: 'Temperatura média',
                            yAxisID: 'yaxis2'
                        }
                    ],
                    labels: (1 < times.length ? [] : ['']).concat(entries.map(function (entry) { return entry.edition + 'ª Edição'; })).concat((1 < times.length ? [] : [''])),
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
                                    stepSize: 1000,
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
                                    stepSize: 5,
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
                                const edition = editions.find(function (edition) { return (items[0].index + 1) == edition.edition; });
                                return 'Data: ' + edition.date;
                            },
                            label: function (item, data) {
                                const dataset = data.datasets[item.datasetIndex];
                                if (0 == item.datasetIndex) {
                                    return dataset.label + ': ' + milliToStr(dataset.data[item.index]);
                                } else {
                                    const edition = editions.find(function (edition) { return (item.index + 1) == edition.edition });
                                    const temp = edition['temp-min'] + '-' + edition['temp-max'];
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
        });
    });
});