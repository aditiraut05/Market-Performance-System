document.addEventListener("DOMContentLoaded", function () {
    const ctx = document.getElementById("performanceChart").getContext("2d");

    const labels = [
        {% for perf in performances %}
            "{{ perf.performance_date|date:'Y-m-d' }}"{% if not forloop.last %},{% endif %}
        {% endfor %}
    ];

    const hireRates = [
        {% for perf in performances %}
            {{ perf.hire_rate|floatformat:2 }}{% if not forloop.last %},{% endif %}
        {% endfor %}
    ];

    const marketRates = [
        {% for perf in performances %}
            {{ perf.market_rate|floatformat:2 }}{% if not forloop.last %},{% endif %}
        {% endfor %}
    ];

    new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Hire Rate",
                    data: hireRates,
                    borderColor: "rgba(75, 192, 192, 1)",
                    backgroundColor: "rgba(75, 192, 192, 0.2)",
                    fill: true,
                    tension: 0.3
                },
                {
                    label: "Market Rate",
                    data: marketRates,
                    borderColor: "rgba(255, 99, 132, 1)",
                    backgroundColor: "rgba(255, 99, 132, 0.2)",
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: "Hire vs Market Rate Performance"
                }
            }
        }
    });
});
