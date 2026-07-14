import React from "react";

export const Checklist: React.FC = () => {
  return (
    <section className="checklist-section page-break">
      <h2>目次 兼 練習チェックリスト</h2>
      <p className="checklist-desc">
        印刷後、ペンで実施日・飛行時間・達成状況を記録して進捗を管理しましょう。
      </p>
      <div className="checklist">
        <table className="checklist-table">
          <thead>
            <tr>
              <th className="col-menu">練習メニュー</th>
              <th className="col-date">実施日時</th>
              <th className="col-time">飛行時間</th>
              <th className="col-check">達成</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. 離着陸とホバリング</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>2. スクエア飛行</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>3. 8の字飛行</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>4. ノーズインサークル</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>5. ピルエットホバリング</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>6. 異常事態における飛行</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>7. フォーポイントスクエア</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>8. サークル（垂直）</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>9. サークル（高度変化）</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>10. 距離感覚</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>11. 直線移動</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>12. 斜め移動</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>13. ピルエット（高度変化）</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>14. ジンバル操作（空撮基礎）</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>15. 追跡（トラッキング）</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>16. 自動飛行の手動再現</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
            <tr>
              <td>17. 高度変化を伴うピルエットスクエア</td>
              <td>月　　日</td>
              <td>分</td>
              <td>
                <div className="print-box"></div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
