
import {
  Sprout,
  Droplets,
  Thermometer,
  CloudRain,
  ArrowUpRight
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Recommended Crops",
      value: "06",
      icon: Sprout,
      description: "Suitable crop options",
    },
    {
      title: "Soil Moisture",
      value: "68%",
      icon: Droplets,
      description: "Sample dashboard value",
    },
    {
      title: "Temperature",
      value: "28°C",
      icon: Thermometer,
      description: "Sample dashboard value",
    },
    {
      title: "Rainfall",
      value: "12 mm",
      icon: CloudRain,
      description: "Sample dashboard value",
    },
  ];

  return (
    <div className="dashboard">

      <div className="welcome-banner">
        <div>
          <h1>Grow Smarter with AgriAssist AI 🌱</h1>
          <p>
            Your smart farming companion for better
            agricultural decisions.
          </p>
        </div>

        <Sprout size={85} />
      </div>

      <h2 className="section-heading">Farm Overview</h2>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={24} />
                </div>
                <ArrowUpRight size={19} />
              </div>

              <h3>{stat.value}</h3>
              <h4>{stat.title}</h4>
              <p>{stat.description}</p>
            </div>
          );
        })}
      </div>

      <div className="content-grid">
        <div className="info-card">
          <h3>Today's Farming Tip 🌾</h3>
          <p>
            Monitor soil moisture regularly and adjust
            irrigation according to crop requirements.
          </p>
        </div>

        <div className="info-card">
          <h3>AI Farming Assistant 🤖</h3>
          <p>
            Get intelligent crop recommendations and
            farming guidance based on your field conditions.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
