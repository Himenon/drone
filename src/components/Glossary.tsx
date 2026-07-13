import React from 'react';

export const Glossary: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>ドローン操縦 用語集</h2>
      <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="description">
          <dl className="glossary-list">
            <dt><strong>ホバリング (Hovering)</strong></dt>
            <dd>機体を空中の一定の高度・位置で静止させること。すべての操縦の基本となります。</dd>

            <dt><strong>スロットル (Throttle)</strong></dt>
            <dd>機体を上昇・下降させるための操作。プロペラの回転数を変化させて高度を調整します。</dd>

            <dt><strong>エルロン (Aileron)</strong></dt>
            <dd>機体を左右に水平移動させる操作。機体を左右に傾けることで移動します。</dd>

            <dt><strong>エレベーター (Elevator)</strong></dt>
            <dd>機体を前後に水平移動させる操作。機体を前後に傾けることで移動します。</dd>

            <dt><strong>ラダー (Rudder)</strong></dt>
            <dd>機体をその場で左右に旋回（回転）させる操作。機首の向きを変えるために使用します。</dd>

            <dt><strong>テールイン (Tail-in)</strong></dt>
            <dd>機体の後ろ側（テール）を操縦者に向けている状態。この状態だと、操縦者の左右と機体の左右が一致するため、最も基本となる向きです。</dd>

            <dt><strong>ノーズイン (Nose-in)</strong></dt>
            <dd>機体の前側（ノーズ）を操縦者に向けている状態。または機首を中心の目標物に向けること。操縦者の左右と機体の左右が逆転するため、高度な空間認識が求められます。</dd>

            <dt><strong>ピルエット (Pirouette)</strong></dt>
            <dd>機体をその場で360度回転させること（ラダー操作）。</dd>

            <dt><strong>ATTIモード (Attitude Mode / アッティモード)</strong></dt>
            <dd>GPSやビジョンセンサー等による自動位置制御を切った状態。風などで機体が流されるため、操縦者が常に手動で位置を修正する必要があります。国家資格試験では異常事態を想定してこのモードでの飛行が求められます。</dd>

            <dt><strong>ジンバル (Gimbal)</strong></dt>
            <dd>カメラの揺れや傾きを吸収し、常に水平を保つ装置。空撮用ドローンには必須の装備で、プロポ（送信機）からカメラの上下の角度（チルト）などを操作できます。</dd>

            <dt><strong>ドローニー (Dronie)</strong></dt>
            <dd>被写体を中心に捉えたまま、機体を斜め上後方へ引き離していく空撮の代表的なカメラワーク（ドローン＋自撮り=セルフィーの造語）。</dd>

            <dt><strong>トラッキング (Tracking)</strong></dt>
            <dd>動く被写体に対して、一定の距離と画角を保ったまま追従して飛行・撮影すること。</dd>
          </dl>
        </div>
      </div>
    </section>
  );
};
