import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import OpacityIcon from "@mui/icons-material/Opacity";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";

export default function InfoBox({ info }) {
  const INIT_URL = "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=80";
  const COLD_URL =
    "https://images.unsplash.com/photo-1608889175597-3ebdc4374c1a?auto=format&fit=crop&w=1200&q=80"; // snowy trees
  const HOT_URL =
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"; // sunny beach
  const RAIN_URL =
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80"; // rain

  return (
    <div
      className="InfoBox"
      style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}
    >
      <Card sx={{ maxWidth: 800, borderRadius: 3, boxShadow: 5 }}>
        <CardMedia
          sx={{ height: 220 }}
          image={
            info.humidity > 80
              ? RAIN_URL
              : info.temperature > 15
              ? HOT_URL
              : INIT_URL
          }
          title="Weather background"
        />
        <CardContent>
          {/* City + Weather */}
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            align="center"
            fontWeight="bold"
          >
            {info.city}
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            sx={{ color: "text.secondary", mb: 2 }}
          >
            {info.weather}
          </Typography>

          {/* Temperature */}
          <Typography
            variant="h3"
            component="p"
            align="center"
            fontWeight="bold"
          >
            {info.temperature}°C
          </Typography>

          <Typography
            variant="subtitle1"
            align="center"
            sx={{ color: "text.secondary", mb: 2 }}
          >
            Feels like {info.feelsLike}°C
          </Typography>

          {/* Min/Max Temps */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "1rem",
            }}
          >
            <Typography
              variant="body1"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <DeviceThermostatIcon sx={{ mr: 0.5, color: "tomato" }} /> Min:{" "}
              {info.tempMin}°C
            </Typography>
            <Typography
              variant="body1"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <DeviceThermostatIcon sx={{ mr: 0.5, color: "orange" }} /> Max:{" "}
              {info.tempMax}°C
            </Typography>
          </div>

          {/* Humidity */}
          <Typography
            variant="body1"
            align="center"
            sx={{
              mt: 2,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <OpacityIcon sx={{ mr: 0.5, color: "skyblue" }} /> Humidity:{" "}
            {info.humidity}%
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
