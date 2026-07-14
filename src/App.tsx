import "./index.css";
import { Checklist } from "./components/Checklist";
import { OperatorDefs } from "./components/OperatorDefs";
import { Glossary } from "./components/Glossary";
import { Section01 } from "./components/sections/Section01";
import { Section02 } from "./components/sections/Section02";
import { Section03 } from "./components/sections/Section03";
import { Section04 } from "./components/sections/Section04";
import { Section05 } from "./components/sections/Section05";
import { Section06 } from "./components/sections/Section06";
import { Section07 } from "./components/sections/Section07";
import { Section08 } from "./components/sections/Section08";
import { Section09 } from "./components/sections/Section09";
import { Section10 } from "./components/sections/Section10";
import { Section11 } from "./components/sections/Section11";
import { Section12 } from "./components/sections/Section12";
import { Section13 } from "./components/sections/Section13";
import { Section14 } from "./components/sections/Section14";
import { Section15 } from "./components/sections/Section15";
import { Section16 } from "./components/sections/Section16";
import { Section17 } from "./components/sections/Section17";
function App() {
  return (
    <div className="book-container">
      <header className="book-header">
        <h1>無人航空機 操縦練習テキスト</h1>
        <p className="subtitle">二等無人航空機操縦士 実地試験・基礎練習対応</p>
      </header>

      <Checklist />

      <Section01 />
      <Section02 />
      <Section03 />
      <Section04 />
      <Section05 />
      <Section06 />
      <Section07 />
      <Section08 />
      <Section09 />
      <Section10 />
      <Section11 />
      <Section12 />
      <Section13 />
      <Section14 />
      <Section15 />
      <Section16 />
      <Section17 />
      
      <Glossary />

      <footer className="book-footer page-break">
        <h3>引用・参考資料</h3>
        <ul>
          <li>
            国土交通省:{" "}
            <a href="https://www.mlit.go.jp/" target="_blank" rel="noreferrer">
              無人航空機操縦士実地試験実施基準 および 実施細則
            </a>
          </li>
          <li>
            JSBプロフェッショナルドローンスクール:{" "}
            <a href="https://pro-drone.jp/practice-menu/" target="_blank" rel="noreferrer">
              ドローンの練習メニュー
            </a>
          </li>
        </ul>
        <p className="note">
          ※本テキストは試験対策の参考用です。実際の試験距離や基準は、受験前に必ず最新の実施細則をご確認ください。
        </p>
      </footer>

      <OperatorDefs />
    </div>
  );
}

export default App;
