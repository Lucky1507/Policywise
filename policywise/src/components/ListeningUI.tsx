// Inside /components/ListeningUI.tsx

import styles from './ListeningUI.module.css';

const ListeningUI = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* The orange circle */}
      <div className="w-48 h-48 rounded-full border-2 border-orange-500 flex items-center justify-center">
        
        {/* --- MODIFIED SVG --- */}
        {/* The 'styles.soundWave' class is now on the SVG container */}
        <svg 
          className={styles.soundWave}
          width="80" 
          height="80" 
          viewBox="0 0 80 80" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Each bar now has its own class */}
          <path className={styles.bar1} d="M10 30 V50" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
          <path className={styles.bar2} d="M20 25 V55" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
          <path className={styles.bar3} d="M30 20 V60" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
          <path className={styles.bar4} d="M40 15 V65" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
          <path className={styles.bar5} d="M50 20 V60" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
          <path className={styles.bar6} d="M60 25 V55" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
          <path className={styles.bar7} d="M70 30 V50" stroke="#0A1D5E" strokeWidth="6" strokeLinecap="round"/>
        </svg>

      </div>
    </div>
  );
};

export default ListeningUI;