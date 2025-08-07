import styles from "./HomePage.module.css";
import Card from "../../components/Card/Card";
import { useState, useEffect } from "react";
import { fetchNui } from "../../utils/fetchNui";

interface HomeFeature {
  desc: string;
  title: string;
  img: string;
  event: string;
}

const HomePage = () => {
  const [features, setFeatures] = useState<HomeFeature[]>([]);

  useEffect(() => {
    // Lấy dữ liệu home features từ client
    fetchNui<{ status: string; data: HomeFeature[] }>("getHomeFeatures")
      .then((response) => {
        if (response.status === "ok") {
          setFeatures(response.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching home features:", error);
        // Fallback data nếu không lấy được từ client
        setFeatures([
          {
            desc: "Cập nhật mới",
            title: "TÍNH NĂNG 1",
            img: "/img/noimg.png",
            event: "default",
          },
          {
            desc: "Cập nhật mới",
            title: "TÍNH NĂNG 2",
            img: "/img/noimg.png",
            event: "default",
          },
        ]);
      });
  }, []);

  const handleFeatureClick = async (feature: HomeFeature) => {
    try {
      const response = await fetchNui<{ status: string; message: string }>(
        "handleFeatureEvent",
        {
          event: feature.event,
        }
      );

      if (response.status === "success") {
        console.log(response.message);
      } else {
        console.error("Error:", response.message);
      }
    } catch (error) {
      console.error("Error handling feature event:", error);
    }
  };

  return (
    <div className={styles.homePage}>
      {features.map((item, idx) => (
        <Card
          key={idx}
          justifyContent="start"
          contentClassName={`${styles.cardContentHome}`}
          onClick={() => handleFeatureClick(item)}
        >
          <p className={styles.cardDesc}>{item.desc}</p>
          <h2 className={styles.cardTitle}>{item.title}</h2>
          <img
            className={styles.cardImg}
            src={item.img}
            alt="Card Placeholder"
          />
        </Card>
      ))}
    </div>
  );
};

export default HomePage;
