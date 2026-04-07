import Card from "./Card";
import { mockData } from "./data/travel-data.mock";

export default function MainContent() {
  return (
    <main className="main">
      {mockData.map((data) => (
        <Card
          key={data.id}
          imgSrc={data.imgSrc}
          country={data.country}
          title={data.title}
          journeyDate={data.journeyDate}
          destinationInfo={data.destinationInfo}
        />
      ))}
    </main>
  );
}
