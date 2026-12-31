import React from 'react';
import { Mountain, Calendar, Compass, ExternalLink, Utensils, Instagram, Hotel, Wallet } from 'lucide-react';
import { assetUrl } from '../assetUrl';

export type MainTabType = 'itinerary' | 'spots' | 'links' | 'food' | 'hotel' | 'expense';
interface HeaderProps { activeTab: MainTabType; setActiveTab: (tab: MainTabType) => void; }
const tabs = [
  {id: 'itinerary', label: '行程總覽', detail: '13 日總表・逐日行程', icon: Calendar},
  {id: 'spots', label: '景點指南', detail: '山間與城市的風景', icon: Compass},
  {id: 'links', label: '行前預約', detail: '票券・交通・實用連結', icon: ExternalLink},
  {id: 'food', label: '美食地圖', detail: '旅行中的每一餐', icon: Utensils},
  {id: 'hotel', label: '飯店住宿', detail: '沿途落腳的地方', icon: Hotel},
  {id: 'expense', label: '旅行花費', detail: '旅程預算與明細', icon: Wallet},
] as const;
export const Header: React.FC<HeaderProps> = ({activeTab, setActiveTab}) => {
  const startJourney = () => {
    setActiveTab('itinerary');
    document.getElementById('travel-content')?.scrollIntoView({behavior: 'smooth'});
  };
  const navigate = (tab: MainTabType) => {
    setActiveTab(tab);
    document.getElementById('travel-content')?.scrollIntoView({behavior: 'smooth'});
  };
  return <>
    <header className="journal-masthead">
      <a href="#" className="journal-brand" aria-label="義大利旅記首頁"><Mountain size={27}/><span>走一趟，義大利<small>ROSIE’S TRAVEL JOURNAL</small></span></a>
      <div className="masthead-note"><a href="https://www.instagram.com/ro_c_diary/" target="_blank" rel="noopener noreferrer"><Instagram size={16}/> @ro_c_diary</a><span>13 日旅程・多洛米蒂與北義城市</span></div>
    </header>
    <section className="journal-hero" aria-label="義大利旅記封面">
      <img src={assetUrl('/image/DSCF6854.webp')} alt="夕陽下的威尼斯大運河與聖母安康聖殿" fetchPriority="high"/>
      <div className="journal-hero-shade"/>
      <figure className="hero-inset"><img src={assetUrl('/image/DSCF4912.webp')} alt="多洛米蒂的高原與山景"/><figcaption>DOLOMITES · 山間時光</figcaption></figure>
      <div className="journal-hero-copy">
        <p className="hero-greeting">Ciao, Italia.</p>
        <p className="journal-eyebrow">ITALY · DOLOMITES & NORTHERN ITALY</p>
        <h1>義大利<span className="hero-title-line">13 日旅行筆記</span></h1>
        <p className="hero-description">從山間出發，走進義大利的日常。<br/>從多洛米蒂的山徑到威尼斯的水巷，收錄沿途風景、美食與行前功課。</p>
        <div className="journal-hero-actions">
          <button onClick={startJourney}><Calendar size={18}/> 跟我走一趟義大利</button>
          <a href="https://www.instagram.com/ro_c_diary/" target="_blank" rel="noopener noreferrer"><span><strong>Instagram · @ro_c_diary</strong><small>影片與沿途的旅行片段</small></span><Instagram size={18}/></a>
        </div>
      </div>
      <div className="journal-hero-bottom"><span>VENEZIA / 水巷裡的黃昏</span><span>多洛米蒂自駕 · 北義城市漫遊</span></div>
    </section>
    <nav className="journal-navigation" aria-label="主要導覽"><div>
      {tabs.map(({id, label, detail, icon: Icon}) => <button key={id} id={`nav-tab-${id}`} title={detail} aria-current={activeTab === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={18}/><span>{label}</span></button>)}
    </div></nav>
  </>;
};
