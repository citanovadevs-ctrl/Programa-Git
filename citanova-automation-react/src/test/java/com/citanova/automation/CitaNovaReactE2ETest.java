package com.citanova.automation;

import org.junit.jupiter.api.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import java.nio.file.*;
import java.util.Map;
import java.io.IOException;
import java.time.LocalDate;
import static org.junit.jupiter.api.Assertions.*;

/** Cada caso crea su propia sesión de Chrome y sus propios datos si los necesita. */
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class CitaNovaReactE2ETest {
    private static final String URL = System.getProperty("baseUrl", "http://127.0.0.1:5173/");
    private static final Path OUT = Path.of("target", "evidencias");
    private WebDriver driver;
    private CitaNovaReactPage page;
    @FunctionalInterface interface Caso { void run() throws Exception; }

    private void execute(String id, String description, boolean mobile, Caso test) throws Exception {
        String evidence = null; Throwable failure = null;
        try {
            Files.createDirectories(OUT);
            ChromeOptions options = new ChromeOptions();
            options.addArguments("--lang=es-CO");
            if (mobile) options.setExperimentalOption("mobileEmulation", Map.of("deviceMetrics", Map.of("width",390,"height",844,"pixelRatio",1,"mobile",true,"touch",true)));
            else options.addArguments("--window-size=1440,1050");
            if (Boolean.getBoolean("headless")) options.addArguments("--headless=new");
            driver = new ChromeDriver(options); // perfil temporal, sin reutilizar el perfil manual
            page = new CitaNovaReactPage(driver, URL);
            page.open(); test.run();
        } catch (Throwable ex) { failure = ex; }
        finally {
            if (driver != null) {
                try { evidence = capture(id + (failure == null ? "" : "_FAIL")); }
                catch (Exception ex) { if (failure == null) failure = ex; else failure.addSuppressed(ex); }
                try { driver.quit(); }
                catch (Exception ex) { if (failure == null) failure = ex; else failure.addSuppressed(ex); }
                driver = null;
            }
            ReporteHtml.registrar(id, description, failure == null,
                failure == null ? "Resultado esperado obtenido." : failure.toString(), evidence);
        }
        if (failure instanceof Error e) throw e;
        if (failure instanceof Exception e) throw e;
        if (failure != null) throw new RuntimeException(failure);
    }
    private String capture(String name) throws IOException {
        Files.copy(((TakesScreenshot)driver).getScreenshotAs(OutputType.FILE).toPath(), OUT.resolve(name+".png"), StandardCopyOption.REPLACE_EXISTING);
        return "evidencias/"+name+".png";
    }
    @AfterAll static void report() throws IOException { ReporteHtml.generar(Path.of("target","reporte-citanova.html"),URL); }

    @Test @Order(1) @DisplayName("CP-01 - Carga del catálogo")
    void catalog() throws Exception { execute("CP-01","Carga del catálogo P05",false,()->{
        assertEquals(3,page.services().size());
        assertTrue(page.visible(page.service("srv1")).getText().contains("Corte de cabello"));
        assertTrue(page.visible(page.service("srv2")).getText().contains("Manicure"));
        assertTrue(page.visible(page.service("srv3")).getText().contains("Masaje relajante"));
        assertTrue(page.visible(By.tagName("footer")).getText().contains("GA7-220501096-AA4-EV03"));
    }); }
    @Test @Order(2) @DisplayName("CP-02 - Selección obligatoria y única")
    void service() throws Exception { execute("CP-02","Selección obligatoria y única del servicio",false,()->{
        assertFalse(page.enabled("serviceContinue"));
        page.selectService("srv1"); assertTrue(page.enabled("serviceContinue"));
        page.selectService("srv2"); assertFalse(page.selected(page.service("srv1")));
        assertTrue(page.selected(page.service("srv2")));
        assertTrue(page.visible(By.cssSelector("[data-testid='selection-status']")).getText().contains("Manicure"));
    }); }
    @Test @Order(3) @DisplayName("CP-03 - Selección de profesional")
    void professional() throws Exception { execute("CP-03","Selección de profesional P06",false,()->{
        page.selectService("srv1"); page.toProfessional();
        assertTrue(page.summary().contains("Corte de cabello"));
        assertFalse(page.enabled("professionalContinue"));
        page.selectProfessional("pro1"); assertTrue(page.selected(page.professional("pro1"))); assertTrue(page.enabled("professionalContinue"));
    }); }
    @Test @Order(4) @DisplayName("CP-04 - Fecha y horario")
    void schedule() throws Exception { execute("CP-04","Selección de fecha y horario P07",false,()->{
        page.toSelectedSchedule(); assertFalse(page.enabled("confirmAppointment"));
        assertTrue(LocalDate.parse(page.date()).isAfter(LocalDate.now()));
        page.chooseDefaultDate(); page.selectTime("11:00"); assertTrue(page.selected(page.time("11:00")));
        assertTrue(page.enabled("confirmAppointment"));
        page.toReview(); assertTrue(page.summary().contains("Laura Poveda")); assertTrue(page.summary().contains("11:00"));
        assertTrue(page.summary().contains("45 min")); assertTrue(page.summary().contains("$35.000"));
    }); }
    @Test @Order(5) @DisplayName("CP-05 - Confirmación")
    void confirmation() throws Exception { execute("CP-05","Confirmación de agendamiento P12",false,()->{
        String id = page.createBooking(); assertTrue(id.matches("CN-[0-9A-F]{8}"),id);
        assertTrue(page.visible(By.id("titulo-exito")).getText().contains("confirmada con éxito"));
        assertTrue(page.visible(By.cssSelector(".appointment-summary")).getText().contains("Laura Poveda"));
    }); }
    @Test @Order(6) @DisplayName("CP-06 - Consulta y detalle")
    void detail() throws Exception { execute("CP-06","Consulta y detalle de cita P08",false,()->{
        String id = page.createBooking(); page.fromSuccess();
        assertTrue(page.booking(id).getText().contains("Confirmada")); page.detail(id);
        assertTrue(page.booking(id).getText().contains("Duración: 45 min"));
        assertTrue(page.booking(id).getText().contains("$35.000"));
    }); }
    @Test @Order(7) @DisplayName("CP-07 - Persistencia tras recargar")
    void persistence() throws Exception { execute("CP-07","Persistencia local tras recargar",false,()->{
        String id = page.createBooking(); page.fromSuccess(); page.booking(id);
        page.refresh(); page.myBookings(); assertTrue(page.booking(id).getText().contains(id));
    }); }
    @Test @Order(8) @DisplayName("CP-08 - Horario ocupado")
    void duplicate() throws Exception { execute("CP-08","Bloqueo de horario ocupado",false,()->{
        page.toSelectedSchedule(); String day=page.date(); page.selectTime("11:00"); page.toReview(); page.confirm();
        page.newBooking(); page.toSelectedSchedule(); assertEquals(day,page.date());
        assertFalse(page.visible(page.time("11:00")).isEnabled());
        assertTrue(page.visible(page.time("14:00")).isEnabled()); assertFalse(page.enabled("confirmAppointment"));
    }); }
    @Test @Order(9) @DisplayName("CP-09 - Filtros")
    void filters() throws Exception { execute("CP-09","Filtros Próximas, Historial y Canceladas",false,()->{
        String id=page.createBooking(); page.fromSuccess(); page.booking(id);
        page.filter("Historial"); page.booking(id); capture("CP-09_historial");
        page.filter("Canceladas"); assertTrue(page.absent(id)); assertEquals("No hay citas para este filtro.",page.emptyMessage());
    }); }
    @Test @Order(10) @DisplayName("CP-10 - Responsive")
    void responsive() throws Exception { execute("CP-10","Diseño responsive 390 × 844 (emulación Chrome)",true,()->{
        assertEquals(390,page.viewportWidth()); assertTrue(page.noHorizontalOverflow(),"P05"); capture("CP-10_P05");
        page.selectService("srv1"); page.toProfessional(); assertTrue(page.noHorizontalOverflow(),"P06"); page.top(); capture("CP-10_P06");
        page.selectProfessional("pro1"); page.toSchedule(); assertTrue(page.noHorizontalOverflow(),"P07"); page.top(); capture("CP-10_P07");
        page.selectTime("11:00"); page.toReview(); assertTrue(page.noHorizontalOverflow(),"Revisión"); page.confirm();
        assertTrue(page.noHorizontalOverflow(),"P12"); page.fromSuccess(); assertTrue(page.noHorizontalOverflow(),"P08"); page.top();
    }); }
}
