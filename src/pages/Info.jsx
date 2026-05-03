import React from "react";
import Locations from "../components/Locations";

const Info = ({ locations }) => {
  return (
    <div>
      <p>
        Naš auto centar nudi veliki izbor vozila, kvalitetnu uslugu i više
        prodajnih mesta u Novom Sadu.
      </p>

      <Locations locations={locations} />
    </div>
  );
};

export default Info;