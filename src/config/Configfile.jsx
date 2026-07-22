let config = {};
let environment = "local";
if (environment == "local") {
  config = {
    frontendurl: "http://localhost:5173/",
    backendurl: "http://localhost:8000/",
  
  };
} else if (environment == "staging") {
  config = {
    frontendurl: "http://localhost:5173/",
    backendurl: "http://localhost:8000/",
  };
} else {
  config = {
    frontendurl: "",
    backendurl: "",
  };
}
export default config;