package com.citanova.automation;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;
import java.util.List;

/** Page Object basado en los identificadores reales de P05, P06, P07, P12 y P08. */
public final class CitaNovaReactPage {
    private final WebDriver driver;
    private final WebDriverWait wait;
    private final String url;
    public CitaNovaReactPage(WebDriver driver, String url) {
        this.driver = driver; this.url = url;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }
    public WebElement visible(By by) { return wait.until(ExpectedConditions.visibilityOfElementLocated(by)); }
    public void click(By by) { wait.until(ExpectedConditions.elementToBeClickable(by)).click(); }
    public void button(String text) { click(By.xpath("//button[normalize-space(.)='" + text + "']")); }
    public void heading(String id) { visible(By.id(id)); }
    public void open() { driver.get(url); heading("titulo-servicio"); }
    public void newBooking() { button("Agendar"); heading("titulo-servicio"); }
    public List<WebElement> services() { return driver.findElements(By.cssSelector("[data-service-id]")); }
    public By service(String id) { return By.cssSelector("[data-service-id='"+id+"']"); }
    public By professional(String id) { return By.cssSelector("[data-professional-id='"+id+"']"); }
    public By time(String hour) { return By.cssSelector("[data-time='"+hour+"']"); }
    public boolean enabled(String id) { return visible(By.id(id)).isEnabled(); }
    public boolean selected(By by) { return "true".equals(visible(by).getDomAttribute("aria-pressed")); }
    public void selectService(String id) { click(service(id)); }
    public void toProfessional() { click(By.id("serviceContinue")); heading("titulo-profesional"); }
    public void selectProfessional(String id) { click(professional(id)); }
    public void toSchedule() { click(By.id("professionalContinue")); heading("titulo-horario"); }
    public String date() { return visible(By.id("appointmentDate")).getDomProperty("value"); }
    public void chooseDefaultDate() { click(By.cssSelector("[data-calendar-date='"+date()+"']")); }
    public void selectTime(String hour) { click(time(hour)); }
    public void toReview() { click(By.id("confirmAppointment")); heading("titulo-confirmar"); }
    public String summary() { return visible(By.cssSelector(".summary-card")).getText(); }
    public String confirm() { click(By.id("guardarCita")); heading("titulo-exito"); return visible(By.cssSelector("[data-testid='appointment-code']")).getText(); }
    public void myBookings() { button("Mis citas"); heading("titulo-citas"); }
    public void fromSuccess() { button("Ver mis citas"); heading("titulo-citas"); }
    public By appointment(String id) { return By.cssSelector("[data-appointment-id='"+id+"']"); }
    public WebElement booking(String id) { return visible(appointment(id)); }
    public void detail(String id) { booking(id).findElement(By.xpath(".//button[normalize-space(.)='Ver detalle']")).click(); visible(By.cssSelector("[data-appointment-id='"+id+"'] .appointment-detail")); }
    public void filter(String text) { button(text); }
    public boolean absent(String id) { return driver.findElements(appointment(id)).isEmpty(); }
    public String emptyMessage() { return visible(By.cssSelector(".appointment-list [role='status']")).getText(); }
    public void refresh() { driver.navigate().refresh(); heading("titulo-servicio"); }
    public void toSelectedSchedule() { selectService("srv1"); toProfessional(); selectProfessional("pro1"); toSchedule(); }
    /** Usa la fecha futura que inicializa la aplicación, no una fecha fija. */
    public String createBooking() { toSelectedSchedule(); chooseDefaultDate(); selectTime("11:00"); toReview(); return confirm(); }
    public boolean noHorizontalOverflow() {
        return Boolean.TRUE.equals(((JavascriptExecutor)driver).executeScript("return document.documentElement.scrollWidth <= window.innerWidth + 1"));
    }
    public long viewportWidth() { return ((Number)((JavascriptExecutor)driver).executeScript("return window.innerWidth")).longValue(); }
    public void top() { ((JavascriptExecutor)driver).executeScript("window.scrollTo(0,0)"); }
}
