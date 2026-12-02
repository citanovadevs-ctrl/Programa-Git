package com.citanova.automation;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

public final class ReporteHtml {

    private record Resultado(String caso, String descripcion, String estado, String detalle, String captura) {}

    private static final List<Resultado> RESULTADOS = new ArrayList<>();
    private static final DateTimeFormatter FECHA = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    private ReporteHtml() {}

    public static synchronized void registrar(String caso, String descripcion, boolean ok,
                                               String detalle, String captura) {
        RESULTADOS.add(new Resultado(caso, descripcion, ok ? "PASSED" : "FAILED", detalle, captura));
    }

    public static synchronized void generar(Path archivo, String baseUrl) throws IOException {
        Files.createDirectories(archivo.getParent());
        long aprobados = RESULTADOS.stream().filter(r -> "PASSED".equals(r.estado())).count();
        long fallidos = RESULTADOS.size() - aprobados;

        StringBuilder filas = new StringBuilder();
        for (Resultado r : RESULTADOS) {
            String clase = "PASSED".equals(r.estado()) ? "ok" : "fail";
            String enlace = r.captura() == null || r.captura().isBlank()
                    ? "-"
                    : "<a href=\"" + esc(r.captura()) + "\">Ver captura</a>";
            filas.append("<tr><td>").append(esc(r.caso())).append("</td><td>")
                    .append(esc(r.descripcion())).append("</td><td class=\"").append(clase).append("\">")
                    .append(r.estado()).append("</td><td>").append(esc(r.detalle())).append("</td><td>")
                    .append(enlace).append("</td></tr>");
        }

        String html = """
                <!doctype html><html lang="es"><head><meta charset="UTF-8">
                <title>CitaNOVA - Reporte de automatización</title>
                <style>
                body{font-family:Arial,sans-serif;background:#f4f7fb;color:#152238;margin:0;padding:32px}
                .wrap{max-width:1100px;margin:auto;background:white;padding:30px;border-radius:16px;box-shadow:0 5px 24px #00000014}
                h1{margin-top:0;color:#183b5b}.meta{background:#edf3f8;padding:14px;border-radius:10px;margin-bottom:18px}
                .stats{display:flex;gap:14px;margin:18px 0}.stat{padding:14px 18px;border-radius:10px;background:#eef5f4}
                table{border-collapse:collapse;width:100%%}th,td{border-bottom:1px solid #dce3ea;padding:12px;text-align:left;vertical-align:top}
                th{background:#edf2f7}.ok{color:#08783e;font-weight:bold}.fail{color:#b42318;font-weight:bold}
                a{color:#075985}code{background:#eef2f6;padding:2px 5px;border-radius:4px}
                </style></head><body><div class="wrap">
                <h1>CitaNOVA React · Automatización E2E</h1>
                <div class="meta"><b>Evidencia:</b> GA7-220501096-AA4-EV03<br>
                <b>URL:</b> <code>%s</code><br><b>Generado:</b> %s</div>
                <div class="stats"><div class="stat"><b>Total:</b> %d</div><div class="stat"><b>Aprobados:</b> %d</div><div class="stat"><b>Fallidos:</b> %d</div></div>
                <table><thead><tr><th>Caso</th><th>Prueba</th><th>Estado</th><th>Detalle</th><th>Evidencia</th></tr></thead><tbody>%s</tbody></table>
                </div></body></html>
                """.formatted(esc(baseUrl), LocalDateTime.now().format(FECHA), RESULTADOS.size(), aprobados, fallidos, filas);

        Files.writeString(archivo, html, StandardCharsets.UTF_8);
    }

    private static String esc(String s) {
        if (s == null) return "";
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                .replace("\"", "&quot;").replace("'", "&#39;");
    }
}
