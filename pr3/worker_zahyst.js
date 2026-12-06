export default {

    async fetch(request) {

        const url = new URL(request.url);
        const path = url.pathname;

        console.log("Отримано запит:", url.pathname);

        // Головна сторінка

        if (path === "/") {

            const html = `
            <!DOCTYPE html>
            <html lang="uk">
            <head>
                <meta charset="UTF-8">
                <title>Cloud API</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background: #f4f6f8;
                        padding: 40px;
                    }
                    .container {
                        max-width: 750px;
                        margin: auto;
                        background: white;
                        padding: 30px;
                        border-radius: 12px;
                    }
                    h1 {
                        color: #f38020;
                    }
                    a {
                        display: block;
                        margin: 15px 0;
                        font-size: 18px;
                    }
                </style>
            </head>
            <body>
                <div class="container">

                    <h1>Хмарний Serverless-застосунок</h1>

                    <p>Практична робота №3</p>
                    <p>Дисципліна: «Хмарні обчислення і хмарні платформи»</p>
                    <p>Ніконов О.Д., КН-23-1</p>

                    <h2>Мої API endpoints</h2>

                    <a href="/api/info">1. Інформація про сервіс</a>
                    <a href="/api/hello?name=Student">2. Персональне привітання</a>
                    <a href="/api/sum?a=10&b=25">3. Хмарний калькулятор</a>
                    <a href="/api/circle?r=5">4. Площа кола</a>
                    <a href="/api/student">5. Про студента</a>
                    <a href="/api/cost?hours=15&price=2.5">Хмарний калькулятор вартості</a>

                </div>
            </body>
            </html>
            `;

            return new Response(html, {
                headers: {
                    "Content-Type": "text/html; charset=UTF-8"
                }
            });
        }

        // API №1

        if (path === "/api/info") {

            return jsonResponse({
                status: "ok",
                course: "Хмарні обчислення і хмарні платформи",
                technology: "Cloudflare Workers",
                model: "Serverless / FaaS",
                message: "Хмарний API успішно працює"
            });
        }

        // API №2

        if (path === "/api/hello") {

            const name = url.searchParams.get("name") || "Student";

            return jsonResponse({
                status: "ok",
                message: `Вітаю, ${name}!`,
                platform: "Cloudflare Workers"
            });
        }

        // API №3

        if (path === "/api/sum") {

            const a = Number(url.searchParams.get("a"));
            const b = Number(url.searchParams.get("b"));

            if (Number.isNaN(a) || Number.isNaN(b)) {

                return jsonResponse({
                    status: "error",
                    message: "Необхідно передати числа a та b"
                }, 400);
            }

            return jsonResponse({
                status: "ok",
                a: a,
                b: b,
                result: a + b
            });
        }

        // Індивідуальне завдання, варіант 7 - площа кола

        if (path === "/api/circle") {

            const rParam = url.searchParams.get("r");
            const r = Number(rParam);

            if (rParam === null || rParam === "" || Number.isNaN(r) || r <= 0) {

                return jsonResponse({
                    status: "error",
                    message: "Параметр r повинен бути додатним числом"
                }, 400);
            }

            const area = Math.PI * r * r;

            return jsonResponse({
                status: "ok",
                radius: r,
                area: Number(area.toFixed(2))
            });
        }

        // Додаткове завдання

        if (path === "/api/student") {

            return jsonResponse({
                student: "Ніконов Олександр Дмитрович",
                group: "КН-23-1",
                course: 4,
                subject: "Хмарні обчислення і хмарні платформи",
                practice: 3
            });
        }

        // Захист, варіант 1 - вартість ресурсу

        if (path === "/api/cost") {

            const hoursParam = url.searchParams.get("hours");
            const priceParam = url.searchParams.get("price");

            const hours = Number(hoursParam);
            const price = Number(priceParam);

            if (
                hoursParam === null || priceParam === null ||
                hoursParam.trim() === "" || priceParam.trim() === "" ||
                Number.isNaN(hours) || Number.isNaN(price) ||
                hours <= 0 || price < 0
            ) {
                return jsonResponse({
                    status: "error",
                    message: "Некоректні параметри hours або price"
                }, 400);
            }

            return jsonResponse({
                status: "ok",
                hours: hours,
                price: price,
                total: hours * price
            });
        }

        // Якщо адреса не знайдена

        return jsonResponse({
            status: "error",
            message: "Запитаний ресурс не знайдено",
            path: path
        }, 404);
    }
};


// Допоміжна функція

function jsonResponse(data, status = 200) {

    return new Response(
        JSON.stringify(data, null, 2),
        {
            status: status,
            headers: {
                "Content-Type": "application/json; charset=UTF-8",
                "Access-Control-Allow-Origin": "*"
            }
        }
    );
}
