source "https://rubygems.org"

# Core gems
gem "jekyll", "~> 4.3.4"
gem "webrick", "~> 1.8"

# Tema compartido de Since (diseño). En local se lee de la carpeta hermana; para publicar, la gema git con la etiqueta.
gem "since-tema", git: "https://github.com/soysebastianrincon-del/since-tema-propio.git", ref: "869742aae2ddb2193c334226b12078b513e31b06" # v0.11.11 (sin etiqueta: el proxy no deja subir tags)

# Platform specific
platforms :windows do
  gem "wdm", ">= 0.1.0"
end

# Compatibility
gem "public_suffix", "~> 5.1"
gem "csv"
gem "base64"
gem "bigdecimal"
