import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./infoBox.css";

export default function InfoBox({ info }) {
  const INIT_URL = "/public/weather.jpg";

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="140"
            image={INIT_URL}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              <p>Tempreture = {info.temp}&deg;C</p>
              <p>Humidity = {info.humidity}</p>
              <p>Temp Min = {info.tempMin}&deg;C</p>
              <p>Temp Max = {info.tempMax}&deg;C</p>
              <p>
                The weather can be described as <b>{info.weather}</b> and feels
                like {info.feelsLike}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
