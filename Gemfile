source "https://rubygems.org"

# Core gems
gem "jekyll", "~> 4.3.4"
gem "webrick", "~> 1.8"

# Tema compartido de Since (diseño). En local se lee de la carpeta hermana; para publicar, la gema git con la etiqueta.
gem "since-tema", git: "https://github.com/Klerpson/since-tema.git", ref: "0f5e59d41aa670283541a66bc07a0f2aa8fbfe3e" # v0.11.10 (sin etiqueta: el proxy no deja subir tags)

# Platform specific
platforms :windows do
  gem "wdm", ">= 0.1.0"
end

# Compatibility
gem "public_suffix", "~> 5.1"
gem "csv"
gem "base64"
gem "bigdecimal"
