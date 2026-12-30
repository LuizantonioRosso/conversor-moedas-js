let convertButton = document.querySelector(".convert-button")
const convertSelect = document.querySelector(".currency-select")
const convertedSelect = document.getElementById("select-to-converted")

function convertValues() {
    let convertInput = document.querySelector(".convert-input").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value-converted")
    const dolarToday = 5.68
    const euroToday = 6.04
    const libraToday = 7.22
    const bitcoinToday = 271707.38

    if (convertSelect.value == 'dolar' && convertedSelect.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(convertInput / dolarToday)
    }


    if (convertSelect.value == 'euro' && convertedSelect.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput / euroToday)
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput / libraToday)
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput / bitcoinToday)
    }


    if (convertSelect.value == "real" && convertedSelect.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput / 1)
    }

    if (convertSelect.value == 'dolar' && convertedSelect.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-us", {
            style: "currency",
            currency: "USD"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(convertInput / 1)
    }

    if (convertSelect.value == 'euro' && convertedSelect.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-us", {
            style: "currency",
            currency: "USD"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput / 1.06)
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-us", {
            style: "currency",
            currency: "USD"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput / 1.27)
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-us", {
            style: "currency",
            currency: "USD"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput / 48198.72)
    }


    if (convertSelect.value == "real" && convertedSelect.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-us", {
            style: "currency",
            currency: "USD"
        }).format(convertInput)


        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput / 0.18)
    }

    if (convertSelect.value == 'dolar' && convertedSelect.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(convertInput / 0.94)
    }

    if (convertSelect.value == 'euro' && convertedSelect.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput / 1)
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput / 1.20)
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput / 45310.17)
    }


    if (convertSelect.value == "real" && convertedSelect.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput)


        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput / 0.17)
    }

     if (convertSelect.value == 'dolar' && convertedSelect.value == "libra") {
       currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(convertInput / 0.79)
    }

    if (convertSelect.value == 'euro' && convertedSelect.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput / 0.83)
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput / 1)
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput / 37832.62)
    }


    if (convertSelect.value == "real" && convertedSelect.value == "libra") {
       currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput / 0.14)
    }

     if (convertSelect.value == 'dolar' && convertedSelect.value == "bitcoin") {
       currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(convertInput / 0.000021)
    }

    if (convertSelect.value == 'euro' && convertedSelect.value == "bitcoin") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertInput / 0.000022)
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "bitcoin") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-Gb", {
            style: "currency",
            currency: "GBP"
        }).format(convertInput / 0.000026)
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "bitcoin") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput / 1)
    }


    if (convertSelect.value == "real" && convertedSelect.value == "bitcoin") {
       currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BTC"
        }).format(convertInput)

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(convertInput / 0.0000037)
    }





}

function currencySelect() {
    const currencyName = document.getElementById("currency-logo")
    const currencyImage = document.querySelector(".img-currency")
    const currencyImageToConvert = document.querySelector(".img-currency-to-convert")
    const currencyNameToConvert = document.getElementById("currency-logo-convert")

    if (convertSelect.value == "dolar" && convertedSelect.value == "real") {
        currencyImageToConvert.src = "./assets/brasil 2.png"
        currencyNameToConvert.innerHTML = "Real"
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/estados-unidos (1) 1.png"
    }

    if (convertSelect.value == "euro" && convertedSelect.value == "real") {
        currencyImageToConvert.src = "./assets/brasil 2.png"
        currencyNameToConvert.innerHTML = "Real"
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/Design sem nome 3.png"
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "real") {
        currencyImageToConvert.src = "./assets/brasil 2.png"
        currencyNameToConvert.innerHTML = "Real"
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/libra 1.png"
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "real") {
        currencyImageToConvert.src = "./assets/brasil 2.png"
        currencyNameToConvert.innerHTML = "Real"
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin 1.png"
    }

    if (convertSelect.value == "real" && convertedSelect.value == "real") {
        currencyImageToConvert.src = "./assets/brasil 2.png"
        currencyNameToConvert.innerHTML = "Real"
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/brasil 2.png"
    }

    // dolar

    if (convertSelect.value == "dolar" && convertedSelect.value == "dolar") {
        currencyImageToConvert.src = "./assets/estados-unidos (1) 1.png"
        currencyNameToConvert.innerHTML = "Dólar Americano"
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/estados-unidos (1) 1.png"
    }

    if (convertSelect.value == "euro" && convertedSelect.value == "dolar") {
        currencyImageToConvert.src = "./assets/estados-unidos (1) 1.png"
        currencyNameToConvert.innerHTML = "Dólar Americano"
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/Design sem nome 3.png"
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "dolar") {
        currencyImageToConvert.src = "./assets/estados-unidos (1) 1.png"
        currencyNameToConvert.innerHTML = "Dólar Americano"
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/libra 1.png"
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "dolar") {
        currencyImageToConvert.src = "./assets/estados-unidos (1) 1.png"
        currencyNameToConvert.innerHTML = "Dólar Americano"
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin 1.png"
    }

    if (convertSelect.value == "real" && convertedSelect.value == "dolar") {
        currencyImageToConvert.src = "./assets/estados-unidos (1) 1.png"
        currencyNameToConvert.innerHTML = "Dólar Americano"
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/brasil 2.png"
    }  

    // euro

    if (convertSelect.value == "dolar" && convertedSelect.value == "euro") {
        currencyImageToConvert.src = "./assets/Design sem nome 3.png"
        currencyNameToConvert.innerHTML = "Euro"
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/estados-unidos (1) 1.png"
    }

    if (convertSelect.value == "euro" && convertedSelect.value == "euro") {
        currencyImageToConvert.src = "./assets/Design sem nome 3.png"
        currencyNameToConvert.innerHTML = "Euro"
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/Design sem nome 3.png"
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "euro") {
        currencyImageToConvert.src = "./assets/Design sem nome 3.png"
        currencyNameToConvert.innerHTML = "Euro"
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/libra 1.png"
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "euro") {
        currencyImageToConvert.src = "./assets/Design sem nome 3.png"
        currencyNameToConvert.innerHTML = "Euro"
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin 1.png"
    }

    if (convertSelect.value == "real" && convertedSelect.value == "euro") {
        currencyImageToConvert.src = "./assets/Design sem nome 3.png"
        currencyNameToConvert.innerHTML = "Euro"
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/brasil 2.png"
    }

    // libra

    if (convertSelect.value == "dolar" && convertedSelect.value == "libra") {
        currencyImageToConvert.src = "./assets/libra 1.png"
        currencyNameToConvert.innerHTML = "Libra Esterlina"
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/estados-unidos (1) 1.png"
    }

    if (convertSelect.value == "euro" && convertedSelect.value == "libra") {
        currencyImageToConvert.src = "./assets/libra 1.png"
        currencyNameToConvert.innerHTML = "Libra Esterlina"
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/Design sem nome 3.png"
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "libra") {
        currencyImageToConvert.src = "./assets/libra 1.png"
        currencyNameToConvert.innerHTML = "Libra Esterlina"
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/libra 1.png"
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "libra") {
        currencyImageToConvert.src = "./assets/libra 1.png"
        currencyNameToConvert.innerHTML = "Libra Esterlina"
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin 1.png"
    }

    if (convertSelect.value == "real" && convertedSelect.value == "libra") {
        currencyImageToConvert.src = "./assets/libra 1.png"
        currencyNameToConvert.innerHTML = "Libra Esterlina"
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/brasil 2.png"
    }

    // bitcoin
    if (convertSelect.value == "dolar" && convertedSelect.value == "bitcoin") {
        currencyImageToConvert.src = "./assets/bitcoin 1.png"
        currencyNameToConvert.innerHTML = "Bitcoin"
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/estados-unidos (1) 1.png"
    }

    if (convertSelect.value == "euro" && convertedSelect.value == "bitcoin") {
        currencyImageToConvert.src = "./assets/bitcoin 1.png"
        currencyNameToConvert.innerHTML = "Bitcoin"
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/Design sem nome 3.png"
    }

    if (convertSelect.value == "libra" && convertedSelect.value == "bitcoin") {
        currencyImageToConvert.src = "./assets/bitcoin 1.png"
        currencyNameToConvert.innerHTML = "Bitcoin"
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/libra 1.png"
    }

    if (convertSelect.value == "bitcoin" && convertedSelect.value == "bitcoin") {
        currencyImageToConvert.src = "./assets/bitcoin 1.png"
        currencyNameToConvert.innerHTML = "Bitcoin"
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin 1.png"
    }

    if (convertSelect.value == "real" && convertedSelect.value == "bitcoin") {
        currencyImageToConvert.src = "./assets/bitcoin 1.png"
        currencyNameToConvert.innerHTML = "Bitcoin"
        currencyName.innerHTML = "Real Brasileiro"
        currencyImage.src = "./assets/brasil 2.png"
    }


    convertValues()
}

convertedSelect.addEventListener("change", currencySelect)
convertSelect.addEventListener("change", currencySelect)
convertButton.addEventListener("click", convertValues)