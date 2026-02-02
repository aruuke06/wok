import React from "react";
import my from "./my.jpeg";
import "./App.css";

function App() {
  return (
    <div className="resume">

      <div className="header">
        <div>
          <h1>• ЖОЖОБЕКОВА АРУУКЕ</h1>
          <p className="role">FRONTEND DEVELOPER</p>
        </div>

        <img src={my} alt="photo" className="avatar" />
      </div>

      <hr />

      <div className="content">

        <div className="left">

          <h3>ОБО МНЕ</h3>
          <p>
            Меня зовут Жожобекова Аруке Байболотовна. Родилась 19 декабря 2006 года.
            Я из Ошской области, Алайского района. Начинающий frontend-разработчик,
            активно развиваюсь в сфере веб-разработки. Работаю с HTML, CSS,
            JavaScript и React. Стремлюсь создавать современные, удобные и
            визуально аккуратные интерфейсы.
          </p>

          <h3>ЯЗЫКИ</h3>
          <p>Кыргызский — свободно</p>
          <p>Русский — свободно</p>

          <h3>НАВЫКИ</h3>
          <ul>
            <li>React</li>
            <li>JavaScript</li>
            <li>HTML</li>
            <li>CSS</li>
            <li>Redux</li>
          </ul>

          <h3>ХОББИ</h3>
          <p>Рисование</p>
          <p>Творчество</p>
          <p>Шитьё</p>
          <p>Готовка</p>

        </div>

        <div className="right">

          <h3>КОНТАКТ</h3>
          <p><b>Телефон</b><br />+996 550 219 237</p>
          <p><b>Email</b><br />zozobekovaaruuke58@gmail.com</p>
          <p><b>Адрес</b><br />Бишкек, Ак-Жар</p>

          <hr />

          <h3>ОБРАЗОВАНИЕ</h3>
          <p>
            Окончила школу-лицей Ат-Башы. После этого обучалась на курсах дизайнера
            в центре «Чырак кыз». В настоящее время прохожу обучение в учебном
            центре «Окурмен».
          </p>

          <hr />

          <h3>ЦЕЛЬ</h3>
          <ul>
            <li>Развиваться в сфере IT, в направлении frontend-разработки</li>
            <li>Изучать современные веб-технологии</li>
            <li>Параллельно изучать английский и корейский языки</li>
            <li>Поступить в колледж и получить качественное образование</li>
          </ul>

        </div>

      </div>

    </div>
  );
}

export default App;
