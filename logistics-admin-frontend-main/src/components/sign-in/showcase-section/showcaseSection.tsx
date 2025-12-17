const ShowcaseSection = () => {
  return (
    <div className="p-6 flex flex-col justify-between">
      <img
        src="https://res.cloudinary.com/damvltogi/image/upload/v1760164521/3_x3iin4.png"
        alt="Logo"
        className="w-20 h-20"
      />
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        "I’m extremely impressed with CargaDoor for their fast and reliable
        service. They always ensure my shipments arrive on time and in perfect
        condition." - John Doe
      </p>
    </div>
  );
};

export default ShowcaseSection;
