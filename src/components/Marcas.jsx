import logotypes from "../assets/Logotypes.png";

function BrandsSection() {
  return (
    <div
      className="brand-strip page-width"
      aria-label="Trusted by Amazon, Dribbble, HubSpot, Notion, Netflix and Zoom"
    >
      <img
        src={logotypes}
        alt="Amazon, Dribbble, HubSpot, Notion, Netflix, Zoom"
      />
    </div>
  );
}

export default BrandsSection;
