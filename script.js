document.addEventListener('DOMContentLoaded', () => {

    /* --- ScrollSpy for Sticky Navbar --- */
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Add a slight offset
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- Chart.js Initializations --- */
    
    // 1. Problem Chart (Bar Chart)
    const ctxProblem = document.getElementById('problemChart');
    if (ctxProblem) {
        new Chart(ctxProblem.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Play Store Rating', 'Survey Rating (Actual UX)'],
                datasets: [{
                    label: 'Rating out of 5',
                    data: [4.2, 2.1],
                    backgroundColor: ['#e5e5ea', '#0071e3'],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, max: 5 }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }

    // 2. Research Chart (Doughnut)
    const ctxResearch = document.getElementById('researchChart');
    if (ctxResearch) {
        new Chart(ctxResearch.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Check Timetable', 'Check Mess Menu', 'View Events', 'Other'],
                datasets: [{
                    data: [45, 35, 15, 5],
                    backgroundColor: ['#0071e3', '#33a1ff', '#8acbff', '#e5e5ea'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // 3. Results Chart (Line Graph)
    const ctxResults = document.getElementById('resultsChart');
    if (ctxResults) {
        new Chart(ctxResults.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5'],
                datasets: [{
                    label: 'Daily Active Users (Projected)',
                    data: [1200, 1800, 3100, 4500, 6200],
                    borderColor: '#0071e3',
                    backgroundColor: 'rgba(0, 113, 227, 0.1)',
                    borderWidth: 3,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#0071e3',
                    pointRadius: 5,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }

});
