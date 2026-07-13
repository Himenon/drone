import './index.css';

function App() {
  return (
    <div className="book-container">
      <header className="book-header">
        <h1>無人航空機 操縦練習テキスト</h1>
        <p className="subtitle">二等無人航空機操縦士 実地試験・基礎練習対応</p>
      </header>

      <section className="checklist-section page-break">
        <h2>目次 兼 練習チェックリスト</h2>
        <p className="checklist-desc">印刷後、ペンで実施日・飛行時間・達成状況を記録して進捗を管理しましょう。</p>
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
              <tr><td>1. 離着陸とホバリング</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>2. スクエア飛行</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>3. 8の字飛行</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>4. ノーズインサークル</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>5. ピルエットホバリング</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>6. 異常事態における飛行 (ATTI)</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>7. フォーポイントスクエア</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>8. サークル（垂直）</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>9. サークル（高度変化）</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>10. 距離感覚</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>11. 直線移動</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>12. 斜め移動</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>13. ピルエット（高度変化）</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>14. ジンバル操作（空撮基礎）</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>15. 追跡（トラッキング）</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
              <tr><td>16. 自動飛行の手動再現</td><td>月　　日</td><td>分</td><td><div className="print-box"></div></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>1. 離着陸とホバリング (Takeoff, Landing & Hovering)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機体を指定されたポイントから離陸させ、一定の高度（目線の高さ、約1.5m）まで上昇させて静止（ホバリング）します。
              機首の向き（テールイン：機体の後ろから見る状態）を維持したまま、風に流されず同じ位置に留まります。終了時は滑らかに指定ポイントへ着陸します。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              指定された範囲内（直径1mの円内）で、<strong>連続して3分間、高度と位置を維持して離着陸を完遂すること（5回連続成功）</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日30分 × 3日間（計1.5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              {/* Scale: roughly 10px = 1m */}
              <circle cx="100" cy="100" r="10" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="2,2" />
              <circle cx="100" cy="100" r="4" fill="#3b82f6" />
              <rect x="85" y="90" width="30" height="20" fill="none" stroke="#10b981" />
              <text x="100" y="80" textAnchor="middle" fontSize="10">離着陸・ホバリング地点</text>
              <line x1="85" y1="120" x2="115" y2="120" stroke="#ef4444" strokeWidth="1" />
              <text x="100" y="132" textAnchor="middle" fontSize="10" fill="#ef4444">着陸枠: 1m x 1m</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>2. スクエア飛行 (Square Flight)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機首の向きを常に前方に保ったまま、四角形の経路を飛行します。
              前進、右移動、後進、左移動を組み合わせ、一定の高度（約1.5m）と速度で飛行します。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              各辺（5m）の真上を正確に通過し、各頂点で機体を一時停止させること。
              <strong>連続で5周成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 5日間（計5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図 (国家資格基準 13m×5m)】</h4>
            <svg viewBox="0 0 300 200" className="svg-diagram">
              <rect x="20" y="50" width="260" height="100" fill="none" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="20" cy="50" r="4" fill="#3b82f6" />
              <text x="10" y="45" fontSize="10">A</text>
              <circle cx="280" cy="50" r="4" fill="#3b82f6" />
              <text x="285" y="45" fontSize="10">B</text>
              <circle cx="280" cy="150" r="4" fill="#3b82f6" />
              <text x="285" y="165" fontSize="10">C</text>
              <circle cx="20" cy="150" r="4" fill="#3b82f6" />
              <text x="10" y="165" fontSize="10">D</text>
              
              <line x1="20" y1="30" x2="280" y2="30" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="150" y="25" textAnchor="middle" fontSize="10" fill="#ef4444">距離: 13m</text>
              
              <line x1="295" y1="50" x2="295" y2="150" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="290" y="100" textAnchor="middle" fontSize="10" fill="#ef4444" transform="rotate(-90 290,100)">距離: 5m</text>

              <path d="M 20 60 L 20 140" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" strokeDasharray="4,4" />
              <text x="65" y="100" textAnchor="middle" fontSize="10" fill="#f97316">機首は常に進行方向</text>
            
              <use href="#operator" x="150" y="185" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>3. 8の字飛行 (Figure 8 Flight)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機首を常に進行方向に向けながら、円を2つ組み合わせた「8の字」のコースを飛行します。
              エルロン（左右）とラダー（旋回）の同時操作が必須となり、機体が外に膨らまないように制御します。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              高度を一定（約1.5m）に保ち、滑らかな円を描くこと。
              <strong>連続で3回（2周を1セットとして）成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 7日間（計7時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図 (国家資格基準 5m円×2)】</h4>
            <svg viewBox="0 0 250 170" className="svg-diagram">
              <circle cx="75" cy="75" r="50" fill="none" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="175" cy="75" r="50" fill="none" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="75" cy="75" r="4" fill="#f97316" />
              <circle cx="125" cy="75" r="4" fill="#3b82f6" />
              <circle cx="175" cy="75" r="4" fill="#f97316" />
              <line x1="25" y1="135" x2="125" y2="135" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="75" y="145" textAnchor="middle" fontSize="10" fill="#ef4444">直径: 5m</text>
              <line x1="125" y1="135" x2="225" y2="135" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="175" y="145" textAnchor="middle" fontSize="10" fill="#ef4444">直径: 5m</text>
              <path d="M 125 75 A 50 50 0 0 1 75 25" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 125 75 A 50 50 0 0 0 175 25" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" />
            
              <use href="#operator" x="125" y="160" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（8の字 水平）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/rg3gIoeAMaU?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/ACul4JpoOK4?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>4. ノーズインサークル (Nose-in Circle)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              中心にある目標物（コーン）に常に機首（ノーズ）を向けた状態で、円を描くように飛行します。
              ラダーで中心を向き続けながら、エルロンで横移動を行う高度な複合操作が必要です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              中心のコーンから一定の距離（半径3m）と高度を保ち、滑らかに1周すること。
              時計回り・反時計回りそれぞれ<strong>連続で3回成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 5日間（計5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <circle cx="100" cy="100" r="60" fill="none" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="100" cy="100" r="5" fill="#f97316" />
              <line x1="100" y1="100" x2="160" y2="100" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="130" y="95" textAnchor="middle" fontSize="10" fill="#ef4444">半径: 3m</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>5. ピルエットホバリング (Pirouette Hovering)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              一定の位置と高度でホバリングしながら、機体をその場で360度回転（ピルエット）させます。
              風がある場合、機首の向きが変わるにつれて修正舵の打つ方向が変わるため、どの向きでも瞬時に機体を制御できる能力が求められます。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              指定された円内（直径2m）に留まり、高度を変えずに360度回転すること。
              <strong>左右両方向で5回ずつ連続成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 3日間（計3時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <circle cx="100" cy="100" r="40" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="4,4" />
              <circle cx="100" cy="100" r="5" fill="#3b82f6" />
              <line x1="60" y1="100" x2="140" y2="100" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="100" y="95" textAnchor="middle" fontSize="10" fill="#ef4444">直径: 2m</text>
              <path d="M 80 70 A 30 30 0 0 1 120 70" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
              <text x="100" y="60" textAnchor="middle" fontSize="10" fill="#10b981">その場で回転</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（ピルエット 水平）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/rXDfLnnCCcg?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/zmXGRnWfc6Y?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/c5bZBLWDNjQ?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/k-BMWGkohz8?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>6. 異常事態における飛行 (ATTIモード飛行)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              GPSやビジョンセンサーによる位置安定機能がオフ（ATTIモード等）の状態で、指定地点間の移動と着陸を行います。
              風の影響で機体が流されるため、常に細かく修正舵を打ち続ける必要があります。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              ATTIモードの状態で、ホバリングから10m先の指定地点への移動、そして正確な着陸を行うこと。
              <strong>連続で5回、指定枠内への着陸を成功させること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 5日間（計5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図 (国家資格基準 横移動)】</h4>
            <svg viewBox="0 0 300 170" className="svg-diagram">
              <rect x="30" y="50" width="30" height="30" fill="none" stroke="#10b981" strokeWidth="2" />
              <text x="45" y="40" textAnchor="middle" fontSize="10">離陸・着陸点</text>
              
              <rect x="240" y="50" width="30" height="30" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="2,2" />
              <text x="255" y="40" textAnchor="middle" fontSize="10">折り返し点</text>
              
              <path d="M 60 55 L 240 55" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 240 75 L 60 75" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              
              <line x1="45" y1="100" x2="255" y2="100" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="150" y="95" textAnchor="middle" fontSize="10" fill="#ef4444">横移動: 規定の距離</text>
              
              <text x="150" y="120" textAnchor="middle" fontSize="10" fill="#f97316">※機首は常に正面(前)を向けたまま横移動</text>
            
              <use href="#operator" x="150" y="160" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>7. フォーポイントスクエア (Four-Point Square)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              四角形の各頂点（4つのポイント）で機体を完全に静止させ、次の進行方向へ機首を90度旋回（ラダー操作）させてから前進する飛行を繰り返します。
              直進飛行と正確な旋回、そしてピタッと止まる制動操作の複合練習です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              各頂点（5m間隔）で正確に一時停止し、機首を進行方向に向けた上でコースを外れずに飛行すること。
              <strong>連続で3周成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 3日間（計3時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <rect x="50" y="50" width="100" height="100" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" />
              <circle cx="50" cy="50" r="4" fill="#3b82f6" />
              <circle cx="150" cy="50" r="4" fill="#3b82f6" />
              <circle cx="150" cy="150" r="4" fill="#3b82f6" />
              <circle cx="50" cy="150" r="4" fill="#3b82f6" />
              <path d="M 40 50 A 10 10 0 0 1 50 40" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 150 40 A 10 10 0 0 1 160 50" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 160 150 A 10 10 0 0 1 150 160" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 50 160 A 10 10 0 0 1 40 150" fill="none" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrow)" />
              <line x1="50" y1="35" x2="150" y2="35" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="100" y="30" textAnchor="middle" fontSize="10" fill="#ef4444">距離: 5m</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>8. サークル（垂直） (Vertical Circle)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機首を一定に向けたまま、スロットル（上昇・下降）とエレベーターまたはエルロン（前後・左右）を同時に操作し、空中に垂直な円（観覧車のような軌道）を描きます。
              高度変化と水平移動を滑らかに同調させる高度なスロットルワークが求められます。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              直径5mの垂直な円を、速度を一定に保ちながら滑らかに描くこと。
              <strong>時計回り・反時計回りそれぞれ連続3周成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 5日間（計5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図（側面図）】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <line x1="20" y1="160" x2="180" y2="160" stroke="#10b981" strokeWidth="2" />
              <text x="100" y="175" textAnchor="middle" fontSize="10" fill="#10b981">地面 (Ground)</text>
              <circle cx="100" cy="90" r="50" fill="none" stroke="#3b82f6" strokeWidth="2" />
              <line x1="100" y1="40" x2="100" y2="140" stroke="#ef4444" strokeWidth="1" strokeDasharray="2,2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="120" y="95" textAnchor="start" fontSize="10" fill="#ef4444">直径: 5m</text>
              <line x1="45" y1="160" x2="45" y2="140" stroke="#6b7280" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="40" y="152" textAnchor="end" fontSize="10" fill="#6b7280">最低高度: 1.5m</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（サークル 垂直）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/iSZs-z63tAI?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/MFo0I_pmEKs?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/XV7ZJsZzlD8?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/LzzOlvhHHGk?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>9. サークル（高度変化） (Spiral / Circle with Altitude Change)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              円を描く水平方向の旋回（サークル飛行）を行いながら、同時に一定のペースで上昇または下降を行います（螺旋軌道）。
              エルロン、エレベーター、ラダーに加えてスロットルの4舵すべてを同時に、かつ一定量で操作し続ける最高難度の練習です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              半径3mの円を描きながら、1周につき高度を2m変化（上昇または下降）させること。
              <strong>上昇で2周、下降で2周を滑らかに連続成功させること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 7日間（計7時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図（鳥瞰図イメージ）】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <path d="M 100 150 C 180 150, 180 50, 100 50 C 30 50, 30 130, 100 130 C 150 130, 150 70, 100 70" fill="none" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="100" cy="100" r="3" fill="#f97316" />
              <line x1="100" y1="100" x2="150" y2="100" stroke="#ef4444" strokeWidth="1" strokeDasharray="2,2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="125" y="95" textAnchor="middle" fontSize="10" fill="#ef4444">半径: 3m</text>
              <text x="100" y="30" textAnchor="middle" fontSize="10" fill="#10b981">※1周につき高度2m変化 (螺旋状)</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（サークル 高度変化）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/-zUuVnviG2M?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>10. 距離感覚 (Sense of Distance)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機体を前方に離し、遠近感が掴みにくい状態から正確に元の位置（または指定位置）まで戻す練習です。
              ドローンは離れるほど位置関係が分かりにくくなるため、周囲の背景や目視の感覚を養います。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              10m先のコーンまで前進し、そのまま後進して離陸地点（1m枠内）に正確に着陸すること。
              <strong>連続5回成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日30分 × 2日間（計1時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 300 150" className="svg-diagram">
              <rect x="50" y="50" width="20" height="20" fill="none" stroke="#10b981" strokeWidth="2" />
              <circle cx="250" cy="60" r="5" fill="#f97316" />
              <path d="M 70 55 L 240 55" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 240 65 L 70 65" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)" />
              <line x1="60" y1="90" x2="250" y2="90" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="155" y="85" textAnchor="middle" fontSize="10" fill="#ef4444">距離: 10m</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（距離感覚）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/JNJ8Bw7Wp68?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/tmhMmHjdnAQ?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>11. 直線移動 (Linear Movement)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              高度を一定に保ちながら、前後（エレベーター）および左右（エルロン）の直線上を真っ直ぐ移動します。
              風に流されず、完全に一直線を描くように微細な修正舵を当て続けます。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              10mの直線を、指定された一定速度でブレずに飛行すること。前後・左右それぞれ<strong>往復3回ずつ成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 2日間（計2時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <line x1="100" y1="20" x2="100" y2="180" stroke="#eab308" strokeWidth="1" strokeDasharray="2,2" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="#eab308" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="100" cy="100" r="5" fill="#3b82f6" />
              <path d="M 100 100 L 100 40" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
              <path d="M 100 100 L 160 100" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
              <line x1="100" y1="110" x2="160" y2="110" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="130" y="125" textAnchor="middle" fontSize="10" fill="#ef4444">距離: 10m</text>
            
              <use href="#operator" x="150" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（直線移動）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/6ZZY5emzTGs?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/V1uVD0bpGg8?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>12. 斜め移動 (Diagonal Movement)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機首を前方に向けたまま、エレベーター（前後）とエルロン（左右）を同時に同じ割合で打ち、斜め45度方向へ直進します。
              2つの舵を正確に同調させないと、直線ではなくカーブを描いてしまうため、指先の繊細なコントロールが必要です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              四角形の対角線（約10m）を、機首を真っ直ぐ保ったまま一直線に飛行すること。
              <strong>各対角線を往復3回ずつ成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 3日間（計3時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <rect x="50" y="50" width="100" height="100" fill="none" stroke="#eab308" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="50" cy="150" r="4" fill="#f97316" />
              <circle cx="150" cy="50" r="4" fill="#f97316" />
              <path d="M 50 150 L 140 60" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <line x1="50" y1="165" x2="150" y2="65" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="110" y="120" textAnchor="middle" fontSize="10" fill="#ef4444" transform="rotate(-45 110,120)">距離: 約10m</text>
            
              <use href="#operator" x="150" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（斜め移動）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/4o8AXPJwkS8?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/b7NFHL9TW4o?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/F3qh7BYIwCg?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>13. ピルエット（高度変化） (Pirouette with Altitude Change)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機体をその場で360度回転（ピルエット）させながら、同時にスロットルを操作して一定のペースで上昇または下降を行います。
              回転による視界の変化に惑わされず、滑らかに高度を変える複合操作です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              機体を回転させながら、高度1.5mから4.5mまで上昇し、再び1.5mまで下降すること。
              <strong>軸をブラさずに上昇・下降を連続3往復成功すること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 4日間（計4時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図（側面イメージ）】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <line x1="20" y1="160" x2="180" y2="160" stroke="#10b981" strokeWidth="2" />
              <text x="100" y="175" textAnchor="middle" fontSize="10" fill="#10b981">地面 (Ground)</text>
              <path d="M 100 140 C 60 130, 140 110, 100 100 C 60 90, 140 70, 100 60" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <circle cx="100" cy="140" r="4" fill="#f97316" />
              <line x1="160" y1="140" x2="160" y2="60" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
              <text x="150" y="100" textAnchor="end" fontSize="10" fill="#ef4444">高度変化: 3m</text>
              <text x="50" y="100" textAnchor="middle" fontSize="10" fill="#3b82f6">回転しながら</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
        <div className="video-container no-print">
          <h4>参考動画（ピルエット 高度変化）</h4>
          <div className="videos">
            <iframe width="320" height="180" src="https://www.youtube.com/embed/mowNRtSoPwg?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/f5OZ6ZxtcWc?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/tjvxVtuhCSQ?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <iframe width="320" height="180" src="https://www.youtube.com/embed/ZNc0c53lnIQ?feature=oembed" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>14. ジンバル操作 (Gimbal Operation)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容（空撮向け）</h3>
            <p>
              国家資格講習とは異なり、空撮では「ジンバル（カメラ）操作」が伴います。
              ドローンを上下させながら、被写体に合わせてジンバルを上下に動かす「ドローニー」などの基礎となる操作です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              被写体を画面の中心に捉え続けたまま、滑らかに機体を上昇・後退させること。
              <strong>カクつきのない映像が撮れるまで反復</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 2日間</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図（ドローニー）】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <path d="M 50 150 L 150 50" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <line x1="140" y1="50" x2="50" y2="140" stroke="#f97316" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="40" cy="160" r="5" fill="#10b981" />
              <text x="40" y="180" textAnchor="middle" fontSize="10">被写体</text>
              <text x="140" y="40" textAnchor="middle" fontSize="10">上昇・後退</text>
              <text x="100" y="100" textAnchor="middle" fontSize="10" fill="#f97316" transform="rotate(-45 100,100)">カメラは常に被写体へ</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>15. 追跡 (Tracking)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容（空撮向け）</h3>
            <p>
              歩行者や自転車などの動く被写体に速度を合わせ、一定の距離と画角を保ったまま追従します。
              自動追跡機能を使わず、手動で滑らかな追跡（前後・左右）を行うことで、自然でダイナミックな映像表現を身につけます。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              被写体を追いかけながら、画面の中心から外さずに滑らかに追従すること。
              <strong>自動追跡と見間違えるレベルの滑らかさを目指す</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 3日間</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図（追跡）】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <path d="M 40 100 C 80 80, 120 120, 160 100" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)" />
              <text x="100" y="90" textAnchor="middle" fontSize="10" fill="#10b981">被写体の動き</text>
              <path d="M 40 150 C 80 130, 120 170, 160 150" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <text x="100" y="140" textAnchor="middle" fontSize="10" fill="#3b82f6">ドローンの追従</text>
              <line x1="100" y1="100" x2="100" y2="150" stroke="#f97316" strokeWidth="1" strokeDasharray="2,2" />
              <text x="120" y="125" textAnchor="middle" fontSize="10" fill="#f97316">一定の距離</text>
            
              <use href="#operator" x="100" y="180" />
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>16. 自動飛行の手動再現 (Manual Auto-Flight)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容（空撮向け）</h3>
            <p>
              最新ドローンに搭載されている自動撮影機能（ドローニー、ロケット、サークルなど）の動きを、あえて手動操作で完全再現する練習です。
              これにより複雑な複合舵の感覚を養い、どんな現場でも応用できる高度な操縦技術を身につけます。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              自動飛行モードの映像と見比べ、遜色のない滑らかなカメラワークと機体制御ができているか確認すること。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 3日間</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図（ロケット）】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <circle cx="100" cy="150" r="10" fill="#10b981" />
              <text x="100" y="170" textAnchor="middle" fontSize="10">被写体</text>
              <line x1="100" y1="130" x2="100" y2="40" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
              <line x1="90" y1="80" x2="100" y2="150" stroke="#f97316" strokeWidth="1" strokeDasharray="2,2" />
              <text x="135" y="85" textAnchor="middle" fontSize="10">垂直上昇 (真下撮影)</text>
            </svg>
          </div>
        </div>
      </section>

      <footer className="book-footer page-break">
        <h3>引用・参考資料</h3>
        <ul>
          <li>国土交通省: <a href="https://www.mlit.go.jp/" target="_blank" rel="noreferrer">無人航空機操縦士実地試験実施基準 および 実施細則</a></li>
          <li>JSBプロフェッショナルドローンスクール: <a href="https://pro-drone.jp/practice-menu/" target="_blank" rel="noreferrer">ドローンの練習メニュー</a></li>
        </ul>
        <p className="note">※本テキストは試験対策の参考用です。実際の試験距離や基準は、受験前に必ず最新の実施細則をご確認ください。</p>
      </footer>
      
      {/* Required for SVG markers */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <g id="operator">
            <circle cx="0" cy="-12" r="6" fill="#475569" />
            <path d="M -8 -2 Q 0 -8 8 -2 L 6 10 L -6 10 Z" fill="#475569" />
            <rect x="-10" y="2" width="20" height="5" fill="#cbd5e1" rx="2" />
            <text x="0" y="22" textAnchor="middle" fontSize="10" fill="#475569" fontWeight="bold">操縦者</text>
          </g>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,1 L5,3 L0,5 Z" fill="currentColor" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}

export default App;
