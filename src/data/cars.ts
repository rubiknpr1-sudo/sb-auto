// База марок и моделей автомобилей с поддержкой русского и английского языков
export interface CarBrand {
  en: string
  ru: string
  models: string[]
}

export const carBrands: CarBrand[] = [
  { en: 'Toyota', ru: 'Тойота', models: ['Camry', 'RAV4', 'Land Cruiser', 'Corolla', 'Highlander', 'Prado', 'Fortuner', 'Hilux', 'Supra', 'Crown'] },
  { en: 'BMW', ru: 'БМВ', models: ['3 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X6', 'X7', 'M3', 'M5', 'iX', 'i4'] },
  { en: 'Mercedes-Benz', ru: 'Мерседес', models: ['C-Class', 'E-Class', 'S-Class', 'GLE', 'GLC', 'GLS', 'A-Class', 'CLA', 'AMG GT', 'EQS', 'G-Class', 'Maybach'] },
  { en: 'Audi', ru: 'Ауди', models: ['A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q3', 'Q5', 'Q7', 'Q8', 'e-tron', 'RS6', 'RS7', 'TT'] },
  { en: 'Lexus', ru: 'Лексус', models: ['RX', 'NX', 'LX', 'ES', 'GX', 'IS', 'UX', 'LC', 'LS', 'TX'] },
  { en: 'Kia', ru: 'Киа', models: ['Rio', 'Sportage', 'Ceed', 'K5', 'Sorento', 'Carnival', 'Seltos', 'Stinger', 'EV6', 'Mohave'] },
  { en: 'Hyundai', ru: 'Хёндай', models: ['Solaris', 'Creta', 'Tucson', 'Santa Fe', 'Palisade', 'Sonata', 'Elantra', 'i30', 'Staria', 'Ioniq 5'] },
  { en: 'Volkswagen', ru: 'Фольксваген', models: ['Polo', 'Tiguan', 'Touareg', 'Golf', 'Passat', 'Jetta', 'Taos', 'ID.4', 'Arteon', 'Multivan'] },
  { en: 'Mazda', ru: 'Мазда', models: ['3', '6', 'CX-5', 'CX-9', 'CX-30', 'CX-60', 'CX-90', 'MX-5', 'CX-50'] },
  { en: 'Nissan', ru: 'Ниссан', models: ['Qashqai', 'X-Trail', 'Murano', 'Patrol', 'Pathfinder', 'Juke', 'Leaf', 'GT-R', 'Navara', 'Terrano'] },
  { en: 'Honda', ru: 'Хонда', models: ['CR-V', 'Civic', 'Accord', 'Pilot', 'HR-V', 'Jazz', 'ZR-V', 'Passport'] },
  { en: 'Mitsubishi', ru: 'Мицубиси', models: ['Outlander', 'Pajero', 'Pajero Sport', 'L200', 'Eclipse Cross', 'ASX', 'Delica'] },
  { en: 'Subaru', ru: 'Субару', models: ['Forester', 'Outback', 'XV', 'WRX', 'Impreza', 'Legacy', 'Crosstrek', 'BRZ'] },
  { en: 'Porsche', ru: 'Порше', models: ['Cayenne', 'Macan', 'Panamera', '911', 'Taycan', 'Boxster', 'Cayman', '718'] },
  { en: 'Land Rover', ru: 'Ленд Ровер', models: ['Range Rover', 'Range Rover Sport', 'Defender', 'Discovery', 'Velar', 'Evoque', 'Discovery Sport'] },
  { en: 'Volvo', ru: 'Вольво', models: ['XC40', 'XC60', 'XC90', 'S60', 'S90', 'V60', 'V90', 'EX30', 'EX90', 'C40'] },
  { en: 'Skoda', ru: 'Шкода', models: ['Octavia', 'Kodiaq', 'Superb', 'Rapid', 'Karoq', 'Kamiq', 'Fabia', 'Enyaq'] },
  { en: 'Ford', ru: 'Форд', models: ['Focus', 'Kuga', 'Explorer', 'Mondeo', 'Mustang', 'Bronco', 'Puma', 'F-150', 'Ranger'] },
  { en: 'Chevrolet', ru: 'Шевроле', models: ['Cruze', 'Captiva', 'Tahoe', 'Traverse', 'Camaro', 'Corvette', 'Trailblazer', 'Orlando'] },
  { en: 'Renault', ru: 'Рено', models: ['Duster', 'Arkana', 'Kaptur', 'Logan', 'Sandero', 'Megane', 'Koleos', 'Kangoo'] },
  { en: 'Lada', ru: 'Лада', models: ['Vesta', 'Granta', 'XRAY', 'Niva Travel', 'Niva Legend', 'Largus', 'Aura'] },
  { en: 'Chery', ru: 'Чери', models: ['Tiggo 4 Pro', 'Tiggo 7 Pro', 'Tiggo 7 Pro Max', 'Tiggo 8 Pro', 'Tiggo 8 Pro Max', 'Arrizo 8'] },
  { en: 'Haval', ru: 'Хавал', models: ['F7', 'F7x', 'Jolion', 'Dargo', 'H5', 'H9', 'M6'] },
  { en: 'Geely', ru: 'Джили', models: ['Coolray', 'Atlas Pro', 'Monjaro', 'Tugella', 'Emgrand', 'Preface'] },
  { en: 'Changan', ru: 'Чанган', models: ['CS35 Plus', 'CS55 Plus', 'CS75 Plus', 'UNI-K', 'UNI-V', 'UNI-T', 'Lamore'] },
  { en: 'Exeed', ru: 'Эксид', models: ['TXL', 'LX', 'VX', 'RX'] },
  { en: 'OMODA', ru: 'Омода', models: ['C5', 'S5', 'C5 GT', 'E5'] },
  { en: 'Jetour', ru: 'Джетур', models: ['Dashing', 'X70 Plus', 'X90 Plus', 'T2'] },
  { en: 'Tank', ru: 'Танк', models: ['300', '500', '700'] },
  { en: 'Infiniti', ru: 'Инфинити', models: ['QX50', 'QX55', 'QX60', 'QX80', 'Q50', 'Q60'] },
  { en: 'Cadillac', ru: 'Кадиллак', models: ['Escalade', 'CT5', 'XT5', 'XT6', 'Lyriq'] },
  { en: 'Jaguar', ru: 'Ягуар', models: ['F-Pace', 'E-Pace', 'XF', 'XE', 'F-Type', 'I-Pace'] },
  { en: 'Peugeot', ru: 'Пежо', models: ['308', '408', '508', '2008', '3008', '5008'] },
  { en: 'Citroen', ru: 'Ситроен', models: ['C4', 'C5 Aircross', 'Berlingo', 'C3'] },
  { en: 'Opel', ru: 'Опель', models: ['Astra', 'Corsa', 'Mokka', 'Grandland', 'Insignia'] },
  { en: 'Genesis', ru: 'Дженезис', models: ['G70', 'G80', 'G90', 'GV60', 'GV70', 'GV80'] },
  { en: 'Jeep', ru: 'Джип', models: ['Grand Cherokee', 'Wrangler', 'Compass', 'Renegade', 'Cherokee'] },
  { en: 'Suzuki', ru: 'Сузуки', models: ['Vitara', 'Jimny', 'SX4', 'Swift', 'S-Cross'] },
  { en: 'Tesla', ru: 'Тесла', models: ['Model 3', 'Model Y', 'Model S', 'Model X', 'Cybertruck'] },
  { en: 'Dodge', ru: 'Додж', models: ['RAM 1500', 'Durango', 'Challenger', 'Charger'] },
  { en: 'Zeekr', ru: 'Зикр', models: ['001', '007', 'X', '009'] },
  { en: 'Li Auto', ru: 'Ли Авто', models: ['L7', 'L9', 'Mega', 'L6'] },
  { en: 'Voyah', ru: 'Вояж', models: ['Free', 'Dream', 'Passion'] },
  { en: 'Dongfeng', ru: 'Донгфенг', models: ['580', 'T5 Evo', 'Mengshi'] },
  { en: 'GAC', ru: 'ГАК', models: ['GS8', 'GN8', 'M8', 'Aion Y', 'Aion S'] },
  { en: 'JAC', ru: 'Джак', models: ['JS4', 'JS6', 'J7', 'T6', 'T8 Pro'] },
  { en: 'Fiat', ru: 'Фиат', models: ['500', 'Panda', 'Tipo', 'Ducato'] },
  { en: 'Alfa Romeo', ru: 'Альфа Ромео', models: ['Giulia', 'Stelvio', 'Tonale'] },
  { en: 'Maserati', ru: 'Мазерати', models: ['Levante', 'Ghibli', 'Quattroporte', 'Grecale', 'MC20'] },
  { en: 'Ferrari', ru: 'Феррари', models: ['F8 Tributo', 'Roma', '296 GTB', 'SF90', 'Purosangue', '812'] },
  { en: 'Lamborghini', ru: 'Ламборгини', models: ['Urus', 'Huracan', 'Revuelto'] },
  { en: 'Bentley', ru: 'Бентли', models: ['Bentayga', 'Continental GT', 'Flying Spur'] },
  { en: 'Rolls-Royce', ru: 'Роллс-Ройс', models: ['Cullinan', 'Ghost', 'Phantom', 'Spectre'] },
  { en: 'Aston Martin', ru: 'Астон Мартин', models: ['DBX', 'DB12', 'Vantage', 'DBS'] },
  { en: 'Mini', ru: 'Мини', models: ['Cooper', 'Countryman', 'Clubman'] },
  { en: 'SsangYong', ru: 'СсангЙонг', models: ['Actyon', 'Kyron', 'Rexton', 'Tivoli', 'Korando'] },
  { en: 'Datsun', ru: 'Датсун', models: ['on-DO', 'mi-DO'] },
  { en: 'UAZ', ru: 'УАЗ', models: ['Patriot', 'Hunter', 'Profi', 'Буханка'] },
  { en: 'GAZ', ru: 'ГАЗ', models: ['Gazelle', 'Sobol', 'Next'] },
]

// Функция поиска с поддержкой русского и английского ввода
export function searchCars(query: string): string[] {
  if (!query || query.length < 1) return []

  const q = query.toLowerCase().trim()
  const results: string[] = []

  // Попробуем найти точное совпадение марки
  const matchedBrand = carBrands.find(
    b => b.en.toLowerCase() === q || b.ru.toLowerCase() === q
  )

  if (matchedBrand) {
    // Если ввели точно марку — показать все модели
    matchedBrand.models.forEach(m => {
      results.push(`${matchedBrand.en} ${m}`)
    })
    return results.slice(0, 15)
  }

  // Ищем по частичному совпадению
  for (const brand of carBrands) {
    const enLower = brand.en.toLowerCase()
    const ruLower = brand.ru.toLowerCase()

    // Проверяем, начинается ли марка с запроса
    if (enLower.startsWith(q) || ruLower.startsWith(q)) {
      // Показать марку + первые модели
      brand.models.slice(0, 5).forEach(m => {
        results.push(`${brand.en} ${m}`)
      })
    } else {
      // Проверяем, содержит ли запрос марку + начало модели
      // Например: "toyota cam" или "тойота кам" или "bmw x5"
      const enPrefix = enLower + ' '
      const ruPrefix = ruLower + ' '

      if (q.startsWith(enPrefix) || q.startsWith(ruPrefix)) {
        const modelQuery = q.startsWith(enPrefix)
          ? q.slice(enPrefix.length)
          : q.slice(ruPrefix.length)

        brand.models
          .filter(m => m.toLowerCase().startsWith(modelQuery))
          .forEach(m => results.push(`${brand.en} ${m}`))
      }
      // Также проверяем содержание запроса в имени марки
      else if (enLower.includes(q) || ruLower.includes(q)) {
        brand.models.slice(0, 3).forEach(m => {
          results.push(`${brand.en} ${m}`)
        })
      }
    }

    if (results.length >= 15) break
  }

  return results.slice(0, 10)
}
