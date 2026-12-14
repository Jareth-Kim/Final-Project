

const ctx2 = document.getElementById('whyNoVote');

const dG = ["Illness or disability","Out of town","Forgot to vote","Not interested","Too busy, conflicting schedule","Transportation problems","Did not like candidates or campaign issues","Registration problems","Bad weather conditions","Inconvenient polling place","Other reason","Don't know or refused"]

const dD = [
	[15.4,9,3.4,10.7,19.9,2.1,9.9,6.8,0.5,3,10.9,8.5],
	[14.9,8.8,2.6,13.4,17.5,2.6,12.9,6,0.2,2.7,11.3,7],
	[14,8.6,3.9,15.7,18.9,3.3,12.7,5.5,0.8,2.7,11.1,3],
	[11.7,7.9,3,15.4,14.3,2.6,24.8,4.4,0,2.1,11.1,2.7],
	[13,6.1,3.7,17.6,13.1,2.4,14.5,4.9,0.1,2.6,14.5,3.2],
	[12.4,7.4,4.1,19.7,17.8,2.2,14.7,3.6,0.3,2.4,12.2,3.1]
]

function makeDatasets(ind) {
	let val = [];
	let inc = 0;
	dD.forEach((d) => {
		let year = 2004 + inc;
		let value = d[ind];
		val.push([year, value]);
		inc++;
	});
	return val;
}

const DATA_COUNT = dG.length;

const labels = [2004, 2008, 2012, 2016, 2020, 2024];
const data2 = {
  labels: labels,
  datasets: [
    {
      label: dG[0],
      data: makeDatasets(0),
      backgroundColor: Utils.CHART_COLORS.red,
    },
    {
      label: dG[1],
      data: makeDatasets(1),
      backgroundColor: Utils.CHART_COLORS.blue,
    },
    {
      label: dG[2],
      data: makeDatasets(2),
      backgroundColor: Utils.CHART_COLORS.green,
    },
    {
      label: dG[3],
      data: makeDatasets(3),
      backgroundColor: Utils.CHART_COLORS.orange,
    },
    {
      label: dG[4],
      data: makeDatasets(4),
      backgroundColor: Utils.CHART_COLORS.yellow,
    },
    {
      label: dG[5],
      data: makeDatasets(5),
      backgroundColor: Utils.CHART_COLORS.purple,
    },
    {
      label: dG[6],
      data: makeDatasets(6),
      backgroundColor: Utils.CHART_COLORS.green,
    },
    {
      label: dG[7],
      data: makeDatasets(7),
      backgroundColor: Utils.CHART_COLORS.red,
    },
    {
      label: dG[8],
      data: makeDatasets(8),
      backgroundColor: Utils.CHART_COLORS.blue,
    },
    {
      label: dG[9],
      data: makeDatasets(9),
      backgroundColor: Utils.CHART_COLORS.yellow,
    },
    {
      label: dG[10],
      data: makeDatasets(10),
      backgroundColor: Utils.CHART_COLORS.orange,
    },
    {
      label: dG[11],
      data: makeDatasets(11),
      backgroundColor: Utils.CHART_COLORS.purple,
    }
  ]
};

const config = {
  type: 'bar',
  data: data2,
  options: {
    plugins: {
      title: {
        display: true,
        text: 'Why don't people vote?'
      },
    },
    responsive: true,
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true
      }
    }
  }
};

const stackedBar = new Chart(ctx2, config);
