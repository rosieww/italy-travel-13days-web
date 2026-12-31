import React from 'react';

const reels = ['DbvHEIhT8UT', 'Da5Fwv5zQb_', 'DcTO5ABzxyh', 'DewT00RsqQe', 'DejeRtrM4TT'];

export const TravelJournal: React.FC = () => <section className="journal-story" aria-label="關於旅記與旅行影片">
  <details className="journal-story-details"><summary>關於這趟旅行 · 山的壯闊，城市的慢時光</summary><div className="journal-intro">
  <div><p className="journal-eyebrow">THE JOURNEY / 關於這趟旅行</p><h2 id="journal-intro-title">山的壯闊，<br/>城市的慢時光。</h2></div>
  <div><p>從米蘭出發，先把五天交給多洛米蒂。在湖畔停一停，走進高原與山徑；再搭上火車，串起威尼斯、佛羅倫斯與北義的城市風景。</p><p>這裡收錄完整的 13 日行程、沿途美食、住宿與預約功課。先看地圖找到旅程方向，再依每天的安排慢慢往下讀。</p><a href="#itinerary-sections">開始閱讀行程</a></div>
  </div></details>
  <details className="journal-reels"><summary>旅行的另一種記錄 · 義大利影片 <span>Instagram</span></summary><p>文字之外，也用影片留住沿途的片刻。</p><div>{reels.map((id, i) => <a key={id} href={`https://www.instagram.com/ro_c_diary/reel/${id}/`} target="_blank" rel="noopener noreferrer">旅行片段 {String(i+1).padStart(2, '0')}</a>)}</div></details>
</section>;
