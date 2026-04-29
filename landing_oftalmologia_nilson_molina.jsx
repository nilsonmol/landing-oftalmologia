export default function LandingOftalmologia() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#ffffff",
      color: "#1f2937",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <img
            src="/logo.png"
            alt="Logo"
            style={{ width: "140px", marginBottom: "10px" }}
          />
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <img
            src="/doctor.jpg"
            alt="Dr. Nilson Molina"
            style={{
              width: "170px",
              height: "170px",
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: "20px",
              border: "3px solid #e5e7eb"
            }}
          />

          <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
            Dr. Nilson Molina
          </h1>
          <p style={{ fontSize: "18px", color: "#4b5563" }}>
            Médico Oftalmólogo · Cirugía y Salud Visual Integral
          </p>

          <a
            href="https://wa.me/59168697607"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <button
              style={{
                marginTop: "20px",
                padding: "15px 30px",
                fontSize: "16px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "#111827",
                color: "white",
                cursor: "pointer"
              }}
            >
              Agendar cita por WhatsApp
            </button>
          </a>
        </div>

        {/* Servicios */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "24px", marginBottom: "15px" }}>Servicios</h2>
          <ul style={{ lineHeight: "1.8", color: "#4b5563" }}>
            <li>• Evaluación oftalmológica completa</li>
            <li>• Cirugía de catarata</li>
            <li>• Cirugía refractiva</li>
            <li>• Tratamiento de glaucoma</li>
            <li>• Patología de retina</li>
            <li>• Atención a niños y adultos</li>
          </ul>
        </section>

        {/* TARJA - CENTRO VISUAL */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
            Tarija · Centro Visual de Oftalmología
          </h2>
          <p style={{ color: "#4b5563" }}>
            🕒 Mañanas: 10:00 – 12:30
          </p>
          <p style={{ color: "#4b5563" }}>
            📞 Recepción: +591 64700231
          </p>
          <a
            href="https://maps.app.goo.gl/r5BYREQmFrm8Zf887?g_st=ipc"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver ubicación en Google Maps
          </a>
        </section>

        {/* TARJA - CENTRO OFTALMOLOGICO DEL SUR */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
            Tarija · Centro Oftalmológico del Sur
          </h2>
          <p style={{ color: "#4b5563" }}>
            🕒 Tardes: 16:00 – 19:30
          </p>
          <p style={{ color: "#4b5563" }}>
            📞 Recepción: +591 72942583
          </p>
          <p style={{ color: "#4b5563" }}>
            📱 Contacto directo y emergencias: +591 68697607
          </p>
          <a
            href="https://maps.app.goo.gl/UoPiCbB7giFFh4668?g_st=ic"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver ubicación en Google Maps
          </a>
        </section>

        {/* SANTA CRUZ */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
            Santa Cruz de la Sierra · Hospital del Ojo
          </h2>
          <p style={{ color: "#4b5563" }}>
            🕒 Tardes: 16:00 – 18:00
          </p>
          <p style={{ color: "#4b5563" }}>
            🕒 Mañanas (posible): 08:00 – 09:30
          </p>
          <p style={{ color: "#4b5563" }}>
            📱 Citas y emergencias: +591 68697607
          </p>
          <a
            href="https://maps.app.goo.gl/JxQHtD4UjKkzdvQGA?g_st=ic"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver ubicación en Google Maps
          </a>
        </section>

        {/* Emergencias */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
            Emergencias Oftalmológicas
          </h2>
          <p style={{ color: "#4b5563" }}>
            📱 +591 68697607
          </p>
        </section>

        <div style={{ textAlign: "center", fontSize: "14px", color: "#9ca3af" }}>
          © 2026 Dr. Nilson Molina · Oftalmología
        </div>
      </div>
    </div>
  );
}
