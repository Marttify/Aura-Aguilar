import React from "react";
import {Link} from "react-router";
import './error.css'

function Error({ statusCode = 500, message = "Ha ocurrido un error" }) {
  return (
    <main className="error-page">
      <h1>{statusCode}</h1>
      <h2>{message}</h2>

      <Link to="/">Volver al inicio</Link>
    </main>
  );
}

export default Error;