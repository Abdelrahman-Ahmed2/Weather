import { useState} from "react";
import { FaWind } from "react-icons/fa";
import { IoLocationSharp, IoTimeSharp } from "react-icons/io5";
import { WiHumidity } from "react-icons/wi";
import { MdDateRange } from "react-icons/md";
import { BsSunFill, BsCloudSunFill, BsCloudRainFill, BsCloudSnowFill, BsCloudFogFill, BsCloudLightningFill } from "react-icons/bs";


import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weatherCondition, setWeatherCondition] = useState("");

  const apikey = import.meta.env.VITE_WEATHER_API_KEY;

  // دالة لتحديد حالة الطقس والحصول على الأيقونة المناسبة
  const getWeatherIcon = (condition) => {
    const text = condition.toLowerCase();
    
    if (text.includes("sunny") || text.includes("clear")) {
      return <BsSunFill className="text-yellow-400 text-3xl sm:text-4xl" />;
    } else if (text.includes("partly cloudy") || text.includes("mostly sunny")) {
      return <BsCloudSunFill className="text-yellow-300 text-3xl sm:text-4xl" />;
    } else if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) {
      return <BsCloudRainFill className="text-blue-400 text-3xl sm:text-4xl" />;
    } else if (text.includes("thunder") || text.includes("storm") || text.includes("lightning")) {
      return <BsCloudLightningFill className="text-yellow-500 text-3xl sm:text-4xl" />;
    } else if (text.includes("snow") || text.includes("blizzard")) {
      return <BsCloudSnowFill className="text-white text-3xl sm:text-4xl" />;
    } else if (text.includes("fog") || text.includes("mist") || text.includes("haze")) {
      return <BsCloudFogFill className="text-gray-300 text-3xl sm:text-4xl" />;
    } else {
      return <BsCloudSunFill className="text-yellow-300 text-3xl sm:text-4xl" />;
    }
  };

  // دالة لتحديد الخلفية حسب حالة الطقس
  const getBackgroundClass = (condition) => {
    const text = condition.toLowerCase();
    
    if (text.includes("sunny") || text.includes("clear")) {
      return "weather-sunny";
    } else if (text.includes("partly cloudy") || text.includes("mostly sunny")) {
      return "weather-partly-cloudy";
    } else if (text.includes("cloudy") || text.includes("overcast")) {
      return "weather-cloudy";
    } else if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) {
      return "weather-rainy";
    } else if (text.includes("thunder") || text.includes("storm") || text.includes("lightning")) {
      return "weather-stormy";
    } else if (text.includes("snow") || text.includes("blizzard")) {
      return "weather-snowy";
    } else if (text.includes("fog") || text.includes("mist") || text.includes("haze")) {
      return "weather-foggy";
    } else {
      return "weather-default";
    }
  };

  // دالة لتحديد لون النص حسب حالة الطقس
  const getTextColorClass = (condition) => {
    const text = condition.toLowerCase();
    
    if (text.includes("sunny") || text.includes("clear")) {
      return "text-yellow-300";
    } else if (text.includes("partly cloudy") || text.includes("mostly sunny")) {
      return "text-yellow-200";
    } else if (text.includes("cloudy") || text.includes("overcast")) {
      return "text-gray-300";
    } else if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) {
      return "text-blue-300";
    } else if (text.includes("thunder") || text.includes("storm") || text.includes("lightning")) {
      return "text-yellow-400";
    } else if (text.includes("snow") || text.includes("blizzard")) {
      return "text-white";
    } else if (text.includes("fog") || text.includes("mist") || text.includes("haze")) {
      return "text-gray-200";
    } else {
      return "text-white";
    }
  };

  // تحديث حالة الطقس عند تغيير البيانات


  async function getWeather() {
    if (!city.trim()) {
      alert("اكتب اسم المدينة");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apikey}&q=${city}&days=7&aqi=no&alerts=no`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
        setLoading(false);
        return;
      }

      setWeather(data);
      setWeatherCondition(data.current.condition.text);
    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء جلب البيانات");
    } finally {
      setLoading(false);
    }
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${apikey}&q=${latitude},${longitude}&days=7&aqi=no&alerts=no`
          );

          const data = await response.json();

          if (!response.ok || data.error) {
            throw new Error(data.error?.message || "Unable to get weather.");
          }

          setWeather(data);
          setWeatherCondition(data.current.condition.text);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Unable to access your location.");
        setLoading(false);
      }
    );
  };

  return (
    <div className={`min-h-screen px-4 py-4 font-sans text-white bg-cover bg-center bg-no-repeat transition-all duration-500 ${weatherCondition ? getBackgroundClass(weatherCondition) : 'weather-default'}`}>
      <div className="max-w-7xl mx-auto">
        {/* عنوان */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-orange-500 mb-6 drop-shadow-lg">
          🌤️ Weather Today
        </h1>

        {/* شريط البحث */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
          <input
            type="text"
            placeholder="🔍 Search City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather();
              }
            }}
            className="w-full sm:w-96 px-4 py-3 rounded-2xl border border-white bg-white/90 text-black focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-gray-500 font-bold"
          />

          <button
            onClick={getWeather}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold cursor-pointer transition-all"
          >
            🔍 Search
          </button>

          <button
            onClick={getCurrentLocation}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold cursor-pointer transition-all"
          >
            📍 Current Location
          </button>
        </div>

        {/* حالة التحميل */}
        {loading && (
          <div className="flex justify-center items-center mt-10">
            <div className="loader">
              <svg id="cloud" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                <defs>
                  <filter id="roundness">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="1.5"></feGaussianBlur>
                    <feColorMatrix values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"></feColorMatrix>
                  </filter>
                  <mask id="shapes">
                    <g fill="white">
                      <polygon points="50 37.5 80 75 20 75 50 37.5"></polygon>
                      <circle cx="20" cy="60" r="15"></circle>
                      <circle cx="80" cy="60" r="15"></circle>
                      <g>
                        <circle cx="20" cy="60" r="15"></circle>
                        <circle cx="20" cy="60" r="15"></circle>
                        <circle cx="20" cy="60" r="15"></circle>
                      </g>
                    </g>
                  </mask>
                  <mask id="clipping" clipPathUnits="userSpaceOnUse">
                    <g id="lines" filter="url(#roundness)">
                      <g mask="url(#shapes)" stroke="white">
                        <line x1="-50" y1="-40" x2="150" y2="-40"></line>
                        <line x1="-50" y1="-31" x2="150" y2="-31"></line>
                        <line x1="-50" y1="-22" x2="150" y2="-22"></line>
                        <line x1="-50" y1="-13" x2="150" y2="-13"></line>
                        <line x1="-50" y1="-4" x2="150" y2="-4"></line>
                        <line x1="-50" y1="5" x2="150" y2="5"></line>
                        <line x1="-50" y1="14" x2="150" y2="14"></line>
                        <line x1="-50" y1="23" x2="150" y2="23"></line>
                        <line x1="-50" y1="32" x2="150" y2="32"></line>
                        <line x1="-50" y1="41" x2="150" y2="41"></line>
                        <line x1="-50" y1="50" x2="150" y2="50"></line>
                        <line x1="-50" y1="59" x2="150" y2="59"></line>
                        <line x1="-50" y1="68" x2="150" y2="68"></line>
                        <line x1="-50" y1="77" x2="150" y2="77"></line>
                        <line x1="-50" y1="86" x2="150" y2="86"></line>
                        <line x1="-50" y1="95" x2="150" y2="95"></line>
                        <line x1="-50" y1="104" x2="150" y2="104"></line>
                        <line x1="-50" y1="113" x2="150" y2="113"></line>
                        <line x1="-50" y1="122" x2="150" y2="122"></line>
                        <line x1="-50" y1="131" x2="150" y2="131"></line>
                        <line x1="-50" y1="140" x2="150" y2="140"></line>
                      </g>
                    </g>
                  </mask>
                </defs>
                <rect x="0" y="0" width="100" height="100" rx="0" ry="0" mask="url(#clipping)"></rect>
                <g>
                  <path d="M33.52,68.12 C35.02,62.8 39.03,58.52 44.24,56.69 C49.26,54.93 54.68,55.61 59.04,58.4 C59.04,58.4 56.24,60.53 56.24,60.53 C55.45,61.13 55.68,62.37 56.63,62.64 C56.63,62.64 67.21,65.66 67.21,65.66 C67.98,65.88 68.75,65.3 68.74,64.5 C68.74,64.5 68.68,53.5 68.68,53.5 C68.67,52.51 67.54,51.95 66.75,52.55 C66.75,52.55 64.04,54.61 64.04,54.61 C57.88,49.79 49.73,48.4 42.25,51.03 C35.2,53.51 29.78,59.29 27.74,66.49 C27.29,68.08 28.22,69.74 29.81,70.19 C30.09,70.27 30.36,70.31 30.63,70.31 C31.94,70.31 33.14,69.44 33.52,68.12Z"></path>
                  <path d="M69.95,74.85 C68.35,74.4 66.7,75.32 66.25,76.92 C64.74,82.24 60.73,86.51 55.52,88.35 C50.51,90.11 45.09,89.43 40.73,86.63 C40.73,86.63 43.53,84.51 43.53,84.51 C44.31,83.91 44.08,82.67 43.13,82.4 C43.13,82.4 32.55,79.38 32.55,79.38 C31.78,79.16 31.02,79.74 31.02,80.54 C31.02,80.54 31.09,91.54 31.09,91.54 C31.09,92.53 32.22,93.09 33.01,92.49 C33.01,92.49 35.72,90.43 35.72,90.43 C39.81,93.63 44.77,95.32 49.84,95.32 C52.41,95.32 55,94.89 57.51,94.01 C64.56,91.53 69.99,85.75 72.02,78.55 C72.47,76.95 71.54,75.3 69.95,74.85Z"></path>
                </g>
              </svg>
            </div>
          </div>
        )}

        {/* الخطأ */}
        {error && (
          <p className="text-center text-red-500 bg-red-500/20 p-3 rounded-xl mb-4">
            ⚠️ {error}
          </p>
        )}

        {/* عرض الطقس الحالي */}
        {weather && !error && (
          <>
            <div className="flex flex-col lg:flex-row justify-center items-center gap-6 mb-8">
              {/* البطاقة الرئيسية */}
              <div className="w-full max-w-2xl px-6 py-6 rounded-3xl bg-black/60 backdrop-blur-lg border border-white/20 shadow-2xl transition-all duration-500">
                {/* أيقونة الطقس والنص معاً */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    {getWeatherIcon(weather.current.condition.text)}
                  </div>
                  <div>
                    <h2 className={`text-xl sm:text-2xl font-bold ${getTextColorClass(weather.current.condition.text)}`}>
                      {weather.current.condition.text}
                    </h2>
                  </div>
                </div>

                {/* الموقع */}
                <div className="flex items-center gap-2 mb-2">
                  <IoLocationSharp className="text-red-500 text-2xl" />
                  <h1 className="font-extrabold text-xl sm:text-2xl md:text-3xl text-white">
                    {weather.location.name}, {weather.location.country}
                  </h1>
                </div>

                {/* التاريخ والوقت */}
                <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm sm:text-base mb-3">
                  <div className="flex items-center gap-1">
                    <MdDateRange />
                    <span>{weather.location.localtime.split(" ")[0]}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IoTimeSharp />
                    <span>
                      {new Date(weather.location.localtime).toLocaleTimeString(
                        "en-US",
                        {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        }
                      )}
                    </span>
                  </div>
                </div>

                {/* درجة الحرارة */}
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-1">
                  {weather.current.temp_c}
                  <sup>°</sup>
                </h1>

                {/* التفاصيل */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-gray-200 text-sm sm:text-base mt-3">
                  <span>
                    🌡 {weather.current.temp_c}
                    <sup>°C</sup> / {weather.current.temp_f}
                    <sup>°F</sup>
                  </span>
                  <div className="flex items-center gap-2">
                    <WiHumidity className="text-blue-400 text-xl" />
                    <span>{weather.current.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaWind className="text-blue-400 text-lg" />
                    <span>{weather.current.wind_kph} km/h</span>
                  </div>
                </div>
              </div>
            </div>

            {/* توقعات الأيام القادمة */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-center text-white mb-6 drop-shadow-lg">
                📅 Next 7 Days Forecast
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {weather.forecast.forecastday.map((day) => (
                  <div
                    key={day.date}
                    className="bg-black/60 backdrop-blur-lg rounded-xl p-4 text-center border border-white/20 hover:scale-105 transition-all duration-300"
                  >
                    <p className="font-bold text-sm sm:text-base text-white">
                      {new Date(day.date).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </p>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      {day.date}
                    </p>
                    <img
                      src={day.day.condition.icon}
                      alt={day.day.condition.text}
                      className="mx-auto w-14 h-14 sm:w-16 sm:h-16"
                    />
                    <p className={`text-sm sm:text-base font-medium ${getTextColorClass(day.day.condition.text)}`}>
                      {day.day.condition.text}
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-orange-400">
                      {day.day.avgtemp_c}
                      <sup>°C</sup>
                    </p>
                    <div className="text-xs sm:text-sm text-gray-300 space-y-0.5">
                      <p>Max: {day.day.maxtemp_c}°C</p>
                      <p>Min: {day.day.mintemp_c}°C</p>
                      <p>💧 {day.day.avghumidity}%</p>
                      <p>💨 {day.day.maxwind_kph} km/h</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;