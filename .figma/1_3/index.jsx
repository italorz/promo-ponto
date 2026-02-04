import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.home}>
      <div className={styles.registers}>
        <div className={styles.register}>
          <img src="../image/ml8nadb3-09vg28y.png" className={styles.geoLocation} />
          <div className={styles.autoWrapper}>
            <p className={styles.createdAt}>03/02/2026 - 11:30</p>
            <div className={styles.onlineRegister} />
          </div>
        </div>
        <div className={styles.register2}>
          <img src="../image/ml8nadb3-09vg28y.png" className={styles.geoLocation} />
          <div className={styles.autoWrapper2}>
            <p className={styles.createdAt}>03/02/2026 - 12:00</p>
            <p className={styles.onlineRegister2}>✅</p>
          </div>
        </div>
        <div className={styles.register2}>
          <img src="../image/ml8nadb3-09vg28y.png" className={styles.geoLocation} />
          <div className={styles.autoWrapper2}>
            <p className={styles.createdAt}>03/02/2026 - 12:30</p>
            <p className={styles.onlineRegister2}>✅</p>
          </div>
        </div>
        <div className={styles.register2}>
          <img src="../image/ml8nadb3-09vg28y.png" className={styles.geoLocation} />
          <div className={styles.autoWrapper2}>
            <p className={styles.createdAt}>03/02/2026 - 13:00</p>
            <p className={styles.onlineRegister2}>☑</p>
          </div>
        </div>
      </div>
      <div className={styles.autoWrapper4}>
        <div className={styles.header}>
          <div className={styles.autoWrapper3}>
            <p className={styles.headerMenuPonto}>Ponto</p>
            <div className={styles.headerSelected} />
          </div>
          <p className={styles.headerMenuMapa}>Mapa</p>
        </div>
        <div className={styles.footerNavBar}>
          <div className={styles.rectangle1}>
            <p className={styles.a0000}>00:00</p>
          </div>
          <div className={styles.btnHome2}>
            <div className={styles.btnHome} />
            <p className={styles.a}>+</p>
          </div>
          <div className={styles.btnSaida}>
            <div className={styles.btnHome2Saida} />
            <p className={styles.saida}>saida</p>
          </div>
          <div className={styles.btnPausa}>
            <div className={styles.btnHome2Saida2} />
            <p className={styles.pausa01Hora}>pausa 01 hora</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
