# La app habilita y abre componentes por su nombre (los del AndroidManifest),
# así que R8 no debe renombrar las clases de android-browser-helper ni las de la app.
-keep class com.google.androidbrowserhelper.** { *; }
-keep class io.github.sergiohgb53.juegodetoby.** { *; }
