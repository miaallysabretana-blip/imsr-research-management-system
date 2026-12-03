// IMSR DMMMSU-SLUC Visual Analytics & Decision Support Charts

let collegeChartInstance = null;
let yearChartInstance = null;
let isoRadarChartInstance = null;
let isoBarChartInstance = null;
let rolloutChartInstance = null;

function initCharts(papers, isoData, rolloutData) {
  renderCollegeChart(papers);
  renderYearChart(papers);
  renderIsoCharts(isoData);
  renderRolloutTimeline(rolloutData);
}

function renderCollegeChart(papers) {
  const ctx = document.getElementById('chartCollege');
  if (!ctx) return;

  if (collegeChartInstance) {
    collegeChartInstance.destroy();
  }

  // Count by college
  const collegeCounts = {
    CCS: 0,
    CE: 0,
    CAS: 0,
    CA: 0,
    CCHAMS: 0,
    CF: 0
  };

  papers.forEach(p => {
    if (collegeCounts[p.college] !== undefined) {
      collegeCounts[p.college]++;
    }
  });

  collegeChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        'CCS (Computer Science)',
        'CE (Education)',
        'CAS (Arts & Sciences)',
        'CA (Agriculture)',
        'CCHAMS (Health Sciences)',
        'CF (Fisheries)'
      ],
      datasets: [{
        label: 'Research Papers Count',
        data: [
          collegeCounts.CCS,
          collegeCounts.CE,
          collegeCounts.CAS,
          collegeCounts.CA,
          collegeCounts.CCHAMS,
          collegeCounts.CF
        ],
        backgroundColor: [
          '#2563eb', // CCS Blue
          '#d97706', // CE Amber/Gold
          '#4f46e5', // CAS Indigo
          '#059669', // CA Emerald Green
          '#db2777', // CCHAMS Pink
          '#0891b2'  // CF Cyan
        ],
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ` ${context.parsed.y} Research Papers`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 },
          grid: { color: '#f1f5f9' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function renderYearChart(papers) {
  const ctx = document.getElementById('chartYear');
  if (!ctx) return;

  if (yearChartInstance) {
    yearChartInstance.destroy();
  }

  const yearCounts = {
    2024: 0,
    2025: 0,
    2026: 0,
    2027: 0
  };

  papers.forEach(p => {
    const yr = p.year || 2026;
    if (yearCounts[yr] !== undefined) {
      yearCounts[yr]++;
    } else {
      yearCounts[yr] = 1;
    }
  });

  const sortedYears = Object.keys(yearCounts).sort();

  yearChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: sortedYears,
      datasets: [{
        label: 'Total Papers Submitted/Published',
        data: sortedYears.map(y => yearCounts[y]),
        borderColor: '#047857',
        backgroundColor: 'rgba(4, 120, 87, 0.12)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#d97706',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 },
          grid: { color: '#f1f5f9' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function renderIsoCharts(isoData) {
  const radarCtx = document.getElementById('chartIsoRadar');
  const barCtx = document.getElementById('chartIsoBar');

  if (!radarCtx || !isoData) return;

  if (isoRadarChartInstance) isoRadarChartInstance.destroy();
  if (isoBarChartInstance && barCtx) isoBarChartInstance.destroy();

  const labels = isoData.characteristics.map(c => c.name);
  const scores = isoData.characteristics.map(c => c.subMedian);

  // Radar Chart
  isoRadarChartInstance = new Chart(radarCtx, {
    type: 'radar',
    data: {
      labels: [
        'Functional Suitability (5.0)',
        'Reliability (4.0)',
        'Usability (4.0)',
        'Performance (4.0)',
        'Maintainability (4.0)',
        'Portability (4.0)',
        'Compatibility (4.0)',
        'Security (4.0 / Acc: 5.0)'
      ],
      datasets: [{
        label: 'Evaluated Sub-Median (42 Users)',
        data: scores,
        backgroundColor: 'rgba(4, 120, 87, 0.25)',
        borderColor: '#047857',
        pointBackgroundColor: '#d97706',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#d97706',
        pointRadius: 5
      }, {
        label: 'Acceptability Threshold (3.40)',
        data: [3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4],
        borderColor: '#94a3b8',
        borderDash: [5, 5],
        borderWidth: 1.5,
        pointRadius: 0,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: '#e2e8f0' },
          grid: { color: '#e2e8f0' },
          suggestedMin: 2.0,
          suggestedMax: 5.0,
          ticks: {
            stepSize: 1.0,
            backdropColor: 'transparent'
          }
        }
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, font: { size: 11 } }
        }
      }
    }
  });

  // Bar breakdown chart
  if (barCtx) {
    isoBarChartInstance = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Median Rating (1.00 - 5.00)',
          data: scores,
          backgroundColor: scores.map(s => s >= 4.2 ? '#059669' : '#047857'),
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              afterLabel: function(context) {
                const char = isoData.characteristics[context.dataIndex];
                return `Rating: ${char.rating}`;
              }
            }
          }
        },
        scales: {
          x: {
            min: 2,
            max: 5,
            ticks: { stepSize: 1 }
          },
          y: {
            grid: { display: false }
          }
        }
      }
    });
  }
}

function renderRolloutTimeline(rolloutData) {
  const container = document.getElementById('rolloutTimelineContainer');
  if (!container || !rolloutData) return;

  const milestones = rolloutData.milestones || [];
  
  let html = `<div class="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-emerald-200">`;

  milestones.forEach((m, idx) => {
    let statusBadge = '';
    let dotColor = 'bg-slate-300';

    if (m.status === 'Completed') {
      statusBadge = '<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">Completed</span>';
      dotColor = 'bg-emerald-600 border-2 border-emerald-100';
    } else if (m.status === 'Active') {
      statusBadge = '<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-300 animate-pulse">In Progress</span>';
      dotColor = 'bg-amber-500 ring-4 ring-amber-100';
    } else {
      statusBadge = '<span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-600 border border-slate-200">Scheduled</span>';
      dotColor = 'bg-slate-400';
    }

    html += `
      <div class="relative group">
        <div class="absolute -left-6 top-1.5 w-4 h-4 rounded-full ${dotColor}"></div>
        <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-emerald-500 hover:shadow-md transition-all">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span class="text-xs font-bold text-emerald-700 tracking-wide uppercase">${m.phase}</span>
            <div class="flex items-center gap-2">
              <span class="text-xs font-medium text-slate-500"><i class="far fa-calendar-alt mr-1"></i>${m.start} to ${m.end}</span>
              ${statusBadge}
            </div>
          </div>
          <h4 class="text-base font-bold text-slate-800">${m.id}. ${m.title}</h4>
          <div class="mt-2 flex items-center text-xs text-slate-600">
            <i class="fas fa-user-tie text-emerald-600 mr-1.5"></i>
            <span class="font-medium">Responsible Lead:</span>&nbsp;<span class="text-slate-800">${m.lead}</span>
          </div>
        </div>
      </div>
    `;
  });

  html += `</div>`;
  container.innerHTML = html;
}
