import './index.css';

function App() {
  return (
    <div className="book-container">
      <header className="book-header">
        <h1>無人航空機 操縦練習テキスト</h1>
        <p className="subtitle">二等無人航空機操縦士 実地試験対応</p>
      </header>

      <section className="practice-section page-break">
        <h2>1. ホバリング (Hovering)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              機体を一定の高度（目線の高さ、約1.5m）と位置に保ち、静止させる基本中の基本です。
              GPS等の位置安定機能（ビジョンセンサー等）をオフにした状態（ATTIモード相当）でも、風に流されず同じ位置に留まれるように修正舵を当て続けます。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              指定された範囲内（例えば半径1mの円内）で、<strong>連続して3分間、高度と位置を維持すること（5回連続成功）</strong>。<br/>
              ※機体が枠外に出たり、高度が大きく変動した場合は不合格。
            </p>
            <h3>想定練習時間</h3>
            <p>1日30分 × 3日間（計1.5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <rect x="50" y="50" width="100" height="100" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="5,5" />
              <circle cx="100" cy="100" r="4" fill="#3b82f6" />
              <text x="100" y="40" textAnchor="middle" fontSize="12">減点区画（黄コーン）</text>
              <text x="100" y="115" textAnchor="middle" fontSize="12">機体</text>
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
              機首の向きが変わらないよう、ラダー操作に注意が必要です。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              各辺の真上を正確に通過し、各頂点で機体を一時停止させること。
              コースから外れず、<strong>連続で5周成功すること</strong>。<br/>
              ※減点区画（イエローゾーン）への進入時は2秒以内に復帰すること。不合格区画（レッドゾーン）進入で即終了。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 5日間（計5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 200" className="svg-diagram">
              <rect x="40" y="40" width="120" height="120" fill="none" stroke="#ef4444" strokeWidth="2" />
              <rect x="60" y="60" width="80" height="80" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="4,4" />
              <rect x="80" y="80" width="40" height="40" fill="none" stroke="#3b82f6" strokeWidth="3" />
              
              <circle cx="80" cy="80" r="3" fill="#3b82f6" />
              <circle cx="120" cy="80" r="3" fill="#3b82f6" />
              <circle cx="120" cy="120" r="3" fill="#3b82f6" />
              <circle cx="80" cy="120" r="3" fill="#3b82f6" />
              
              <text x="100" y="30" textAnchor="middle" fontSize="10" fill="#ef4444">不合格区画</text>
              <text x="100" y="55" textAnchor="middle" fontSize="10" fill="#eab308">減点区画</text>
              <text x="100" y="105" textAnchor="middle" fontSize="10" fill="#3b82f6">正常ルート (青コーン)</text>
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
              機首を常に進行方向に向けながら、直径約5mの円を2つ組み合わせた「8の字」のコースを飛行します。
              エルロン（左右移動）とラダー（旋回）の同時操作（当て舵）が必須となり、機体が外に膨らまないように制御します。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              高度を一定（約1.5m）に保ち、滑らかな円を描くこと。
              <strong>連続で3回（2周を1セットとして）、コースを逸脱せずに成功すること</strong>。<br/>
              ※視線を機体ではなく、進行方向の少し先を見るのがコツです。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 7日間（計7時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 150" className="svg-diagram">
              <path d="M 100 75 C 100 25, 40 25, 40 75 C 40 125, 100 125, 100 75 C 100 25, 160 25, 160 75 C 160 125, 100 125, 100 75 Z" fill="none" stroke="#3b82f6" strokeWidth="3" />
              <circle cx="70" cy="75" r="3" fill="#f97316" />
              <circle cx="130" cy="75" r="3" fill="#f97316" />
              <text x="100" y="145" textAnchor="middle" fontSize="10">中心コーンを回るように8の字を描く</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="practice-section page-break">
        <h2>4. 異常事態における飛行 (ATTIモード飛行)</h2>
        <div className="content-grid">
          <div className="description">
            <h3>練習内容</h3>
            <p>
              GNSS（GPS等）やビジョンセンサーによる位置安定機能が失われた状態（ATTIモード）を想定した練習です。
              風の影響をダイレクトに受けるため、機体が流される方向と逆方向に細かく舵を打ち続ける必要があります。
            </p>
            <h3>テスト方法・合格基準</h3>
            <p>
              ATTIモードの状態で、ホバリングから指定された地点への移動、そして正確な着陸を行うこと。
              <strong>連続で5回、指定枠内への着陸を成功させること</strong>。
            </p>
            <h3>想定練習時間</h3>
            <p>1日1時間 × 5日間（計5時間）</p>
          </div>
          <div className="diagram">
            <h4>【飛行計画図・コーン配置】</h4>
            <svg viewBox="0 0 200 150" className="svg-diagram">
              <rect x="20" y="60" width="40" height="40" fill="none" stroke="#10b981" strokeWidth="2" />
              <text x="40" y="85" textAnchor="middle" fontSize="12">離陸</text>
              
              <rect x="140" y="60" width="40" height="40" fill="none" stroke="#ef4444" strokeWidth="2" />
              <text x="160" y="85" textAnchor="middle" fontSize="12">着陸</text>
              
              <path d="M 60 80 Q 100 40 140 80" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" markerEnd="url(#arrow)" />
              
              <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
                </marker>
              </defs>
            </svg>
          </div>
        </div>
      </section>

      <footer className="book-footer page-break">
        <h3>引用・参考資料</h3>
        <ul>
          <li>国土交通省: <a href="https://www.mlit.go.jp/" target="_blank" rel="noreferrer">無人航空機操縦士実地試験実施基準 および 実施細則</a></li>
          <li>各種ドローンスクール・教習所が公開している実地試験対策解説（YouTube等）</li>
        </ul>
        <p className="note">※本テキストは試験対策の参考用です。受験前には必ず国土交通省の最新の実施細則をご確認ください。</p>
      </footer>
    </div>
  );
}

export default App;
