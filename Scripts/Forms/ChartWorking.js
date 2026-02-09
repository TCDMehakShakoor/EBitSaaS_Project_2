$(document).ready(function () {

    $.getJSON('@Url.Action("GetData", "Login")', function (data) {
        var dataForChart = data;
        var jsondatat = [];
        for (var i in dataForChart) {
            // var serie = new Array(json[i].Projects, json[i].Bugs);
            jsondatat.push([dataForChart[i].Name, dataForChart[i].y]);
        }
        var options = {
            chart: {
                renderTo: 'container',
                type: 'pie'
            },
            
 
            series: [{
                data: jsondatat
            }]
        };

        var chart = new Highcharts.Chart(options);
    });
});
//$(document).ready(function () {

    
//    $.getJSON("/Login/GetData", function (data) {

//        var json = data;
//        var jsondata = [];
//        for (var i in json) {
//            // var serie = new Array(json[i].Projects, json[i].Bugs);
//            jsondata.push([json[i].Name, json[i].y]);
//        }

//        var chart = new Highcharts.Chart(s{
//            chart: {
//                renderTo: 'container',
//                type: 'pie',
//                plotBackgroundColor: null,
//                plotBorderWidth: null,
//                plotShadow: false
//            },
//            title: {
//                text: 'Income statement Montly Report'
//            },

//            plotOptions: {
//                pie: {
//                    showInLegend: true,
//                    animation: false,
//                    allowPointSelect: true,
//                    cursor: 'pointer'
//                }
//            },
//            legend: {
//                enabled: true
//            },
//            series: [{
//                type: 'pie',
//                data: jsondata
//            }]
//        });
//    });
//});
// Build the chart

//$(document).ready(function () {
//Highcharts.chart('container', {
//    chart: {
//        plotBackgroundColor: null,
//        plotBorderWidth: null,
//        plotShadow: false,
//        type: 'pie'
//    },
//    title: {
//        text: 'Browser market shares in January, 2018'
//    },
//    tooltip: {
//        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
//    },
//    plotOptions: {
//        pie: {
//            allowPointSelect: true,
//            cursor: 'pointer',
//            dataLabels: {
//                enabled: false
//            },
//            showInLegend: true
//        }
//    },
//    series: [{
//        name: 'Brands',
//        colorByPoint: true,
//        data: [{
//            name: 'Chrome',
//            y: 61.41,
//            sliced: true,
//            selected: true
//        }, {
//            name: 'Internet Explorer',
//            y: 11.84
//        }, {
//            name: 'Firefox',
//            y: 10.85
//        }, {
//            name: 'Edge',
//            y: 4.67
//        }, {
//            name: 'Safari',
//            y: 4.18
//        }, {
//            name: 'Other',
//            y: 7.05
//        }]
//    }]
//});
//});