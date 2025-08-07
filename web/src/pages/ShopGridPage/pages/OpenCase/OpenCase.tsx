import { useRef, useState, forwardRef, useImperativeHandle } from "react";
import styles from "./OpenCase.module.css";
import backgroundRoll from "../../../../assets/background-roll.png";
import lineImage from "../../../../assets/line.png";

interface CaseItem {
  skin: string;
  img: string;
  rarity: string;
}

interface OpenCaseRef {
  openCaseWithData: (items: CaseItem[]) => void;
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min)) + min;
}

const ROLLER_LENGTH = 101;
const WIN_INDEX = 78;

const OpenCase = forwardRef<OpenCaseRef>((_props, ref) => {
  const [rolling, setRolling] = useState(false);
  const [winItem, setWinItem] = useState<CaseItem | null>(null);
  const rollerRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    openCaseWithData: (items: CaseItem[]) => {
      handleRoll(items);
    },
  }));

  const handleRoll = (caseItems: CaseItem[]) => {
    if (rolling || caseItems.length === 0) return;
    setRolling(true);
    setWinItem(null);

    // Random win
    const winIdx = randomInt(0, caseItems.length);
    const win = caseItems[winIdx];

    // Generate roller items
    const rollerItems = Array.from({ length: ROLLER_LENGTH }, () => {
      let item = caseItems[0];
      const r = randomInt(0, 1000);
      if (r < 50 && caseItems.length > 2) item = caseItems[2];
      else if (r > 500 && caseItems.length > 1) item = caseItems[1];
      else item = caseItems[randomInt(0, caseItems.length)];
      return item;
    });
    rollerItems[WIN_INDEX] = win;

    if (rollerRef.current) {
      rollerRef.current.innerHTML = "";
      rollerItems.forEach((item, idx) => {
        const div = document.createElement("div");
        div.className = `${styles.item} ${
          idx % 2 === 0 ? styles.itemReverse : styles.itemNormal
        } ${styles.itemRarityBar} ${styles[`rarity-${item.rarity}`]}`;
        div.style.backgroundImage = `url(${item.img})`;
        div.style.backgroundSize = "cover";
        div.style.backgroundPosition = "center";
        div.id = `CardNumber${idx}`;
        rollerRef.current!.appendChild(div);
      });
    }

    // Start animation
    if (rollerRef.current) {
      rollerRef.current.style.transition = "none";
      rollerRef.current.style.marginLeft = "0px";
      setTimeout(() => {
        if (rollerRef.current) {
          rollerRef.current.style.transition =
            "all 8s cubic-bezier(.08,.6,0,1)";
          rollerRef.current.style.marginLeft = `calc(-6500px)`;
        }
      }, 50);
    }

    // After animation
    setTimeout(() => {
      if (rollerRef.current) {
        const winDiv = document.getElementById("CardNumber" + WIN_INDEX);
        if (winDiv) winDiv.classList.add(styles.winningItem);
      }
      setWinItem(win);
      setRolling(false);
    }, 8500);
  };

  return (
    <div>
      <div className={styles.raffleRoller}>
        <img className={styles.backgroundRoll} src={backgroundRoll} alt="" />
        <img className={styles.lineImage} src={lineImage} alt="" />
        <div className={styles.raffleRollerHolder}>
          <div className={styles.raffleRollerContainer} ref={rollerRef}></div>
        </div>
      </div>
      {winItem && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h3>Bạn đã trúng:</h3>
            <div style={{marginBottom: '1rem'}}>
              <img
                src={winItem.img}
                alt={winItem.skin}
                className={styles.winItemImg}
              />
            </div>
            <div style={{color: '#32b0ee', fontWeight: 600, fontSize: '1.3rem', marginBottom: '1.2rem'}}>{winItem.skin}</div>
            <button className={styles.confirmBtn} onClick={() => setWinItem(null)}>
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

OpenCase.displayName = "OpenCase";

export default OpenCase;
