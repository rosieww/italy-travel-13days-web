import React from 'react';
import { Mountain, TrainFront, Map, TicketCheck } from 'lucide-react';
import { assetUrl } from '../assetUrl';

export const OverviewImage: React.FC = () => (
  <section className="route-overview" aria-labelledby="route-overview-title">
    <div className="route-copy">
      <p className="journal-eyebrow"><Map size={16}/> THE ROUTE / 旅程路線</p>
      <h2 id="route-overview-title">義大利行程概括地圖</h2>
      <p className="route-description">先從地圖認識這趟旅程，再依每天的安排慢慢往下讀。</p>
      <div className="route-phases">
        <div><Mountain size={21}/><span><strong>5 天山區自駕</strong><small>Day 1–5 · 多洛米蒂</small></span></div>
        <div><TrainFront size={21}/><span><strong>8 天北義城市</strong><small>Day 6–13 · 城市與湖畔</small></span></div>
      </div>
      <p className="route-cities">米蘭 · 多洛米蒂 · 威尼斯<br/>佛羅倫斯 · 比薩 · 科莫湖</p>
      <div className="route-ticket-tip"><TicketCheck size={19}/><p><strong>買好票，記得確認驗票</strong><span>需啟用的紙本車票，上車前請先在機台打卡。完整提醒收錄於「行前預約」及城市逐日行程。</span></p></div>
    </div>
    <figure className="route-map">
      <a href={assetUrl('/image/italy-itinerary-overview.png?v=2')} target="_blank" rel="noopener noreferrer" aria-label="另開分頁查看完整義大利行程地圖">
        <img src={assetUrl('/image/italy-itinerary-overview.png?v=2')} alt="義大利行程概括地圖，標示米蘭、多洛米蒂、威尼斯、佛羅倫斯、比薩及交通動線" width="1408" height="1117"/>
      </a>
      <figcaption>點選地圖可另開分頁，放大查看路線與交通時間。</figcaption>
    </figure>
  </section>
);
