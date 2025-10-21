from sqlalchemy.orm import Session
from database import SessionLocal
from models import Task

def create_tasks():
    db = SessionLocal()
    
    tasks_data = [
        # Web задачи (20 задач)
        {
            "title": "SQL Injection - Простой обход",
            "description": "Найдите способ обойти аутентификацию через SQL-инъекцию. Сайт: http://vulnerable-site.com/login",
            "category": "Web",
            "difficulty": "Easy",
            "points": 100,
            "flag": "flag{sql_injection_basic}",
            "hint": "Попробуйте ввести ' OR '1'='1 в поле логина"
        },
        {
            "title": "XSS - Отраженная атака",
            "description": "Найдите XSS-уязвимость в поисковой форме. Сайт: http://vulnerable-site.com/search",
            "category": "Web",
            "difficulty": "Easy",
            "points": 100,
            "flag": "flag{xss_reflected}",
            "hint": "Попробуйте ввести <script>alert('XSS')</script>"
        },
        {
            "title": "LFI - Локальное включение файлов",
            "description": "Используйте LFI для чтения файла /etc/passwd. Параметр: file",
            "category": "Web",
            "difficulty": "Easy",
            "points": 150,
            "flag": "flag{lfi_basic}",
            "hint": "Попробуйте ../../../etc/passwd"
        },
        {
            "title": "RFI - Удаленное включение файлов",
            "description": "Используйте RFI для выполнения удаленного кода. Параметр: include",
            "category": "Web",
            "difficulty": "Medium",
            "points": 300,
            "flag": "flag{rfi_remote}",
            "hint": "Создайте PHP-шелл на своем сервере"
        },
        {
            "title": "CSRF - Межсайтовая подделка запроса",
            "description": "Создайте CSRF-атаку для изменения пароля администратора",
            "category": "Web",
            "difficulty": "Medium",
            "points": 400,
            "flag": "flag{csrf_attack}",
            "hint": "Создайте HTML-форму с POST-запросом"
        },
        {
            "title": "XXE - XML External Entity",
            "description": "Используйте XXE для чтения файлов сервера. Загрузите XML-файл",
            "category": "Web",
            "difficulty": "Medium",
            "points": 500,
            "flag": "flag{xxe_external}",
            "hint": "Используйте DOCTYPE с SYSTEM и file://"
        },
        {
            "title": "SSRF - Подделка запросов на стороне сервера",
            "description": "Используйте SSRF для доступа к внутренним сервисам",
            "category": "Web",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{ssrf_internal}",
            "hint": "Попробуйте http://localhost:22 или http://127.0.0.1:3306"
        },
        {
            "title": "NoSQL Injection",
            "description": "Обойдите NoSQL-аутентификацию используя MongoDB-инъекцию",
            "category": "Web",
            "difficulty": "Medium",
            "points": 600,
            "flag": "flag{nosql_injection}",
            "hint": "Используйте операторы $ne, $gt, $regex"
        },
        {
            "title": "JWT - Подделка токенов",
            "description": "Подделайте JWT-токен для получения прав администратора",
            "category": "Web",
            "difficulty": "Hard",
            "points": 700,
            "flag": "flag{jwt_forgery}",
            "hint": "Попробуйте алгоритм 'none' или слабый ключ"
        },
        {
            "title": "IDOR - Небезопасная прямая ссылка на объект",
            "description": "Получите доступ к чужим данным через IDOR-уязвимость",
            "category": "Web",
            "difficulty": "Easy",
            "points": 200,
            "flag": "flag{idor_access}",
            "hint": "Попробуйте изменить ID пользователя в URL"
        },
        {
            "title": "Directory Traversal",
            "description": "Получите доступ к файлам вне веб-директории",
            "category": "Web",
            "difficulty": "Easy",
            "points": 150,
            "flag": "flag{directory_traversal}",
            "hint": "Используйте ../ для выхода из директории"
        },
        {
            "title": "HTTP Parameter Pollution",
            "description": "Используйте HPP для обхода валидации параметров",
            "category": "Web",
            "difficulty": "Medium",
            "points": 400,
            "flag": "flag{http_parameter_pollution}",
            "hint": "Передайте несколько параметров с одинаковым именем"
        },
        {
            "title": "Race Condition",
            "description": "Используйте состояние гонки для получения двойной оплаты",
            "category": "Web",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{race_condition}",
            "hint": "Отправьте несколько запросов одновременно"
        },
        {
            "title": "Session Fixation",
            "description": "Используйте фиксацию сессии для захвата аккаунта",
            "category": "Web",
            "difficulty": "Medium",
            "points": 500,
            "flag": "flag{session_fixation}",
            "hint": "Закрепите сессию до аутентификации"
        },
        {
            "title": "Clickjacking",
            "description": "Создайте clickjacking-атаку для выполнения действий от имени пользователя",
            "category": "Web",
            "difficulty": "Easy",
            "points": 250,
            "flag": "flag{clickjacking}",
            "hint": "Используйте iframe с прозрачным оверлеем"
        },
        {
            "title": "HTTP Header Injection",
            "description": "Используйте инъекцию HTTP-заголовков для XSS",
            "category": "Web",
            "difficulty": "Medium",
            "points": 450,
            "flag": "flag{header_injection}",
            "hint": "Попробуйте ввести \r\n в заголовки"
        },
        {
            "title": "Server-Side Template Injection",
            "description": "Используйте SSTI для выполнения кода на сервере",
            "category": "Web",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{ssti_execution}",
            "hint": "Попробуйте {{7*7}} в шаблонах"
        },
        {
            "title": "Deserialization Attack",
            "description": "Используйте небезопасную десериализацию для RCE",
            "category": "Web",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{deserialization_rce}",
            "hint": "Создайте вредоносный сериализованный объект"
        },
        {
            "title": "Web Cache Poisoning",
            "description": "Отравьте кэш веб-сервера для атаки других пользователей",
            "category": "Web",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{cache_poisoning}",
            "hint": "Используйте заголовки X-Forwarded-Host"
        },
        {
            "title": "HTTP Request Smuggling",
            "description": "Используйте HTTP Request Smuggling для обхода фильтров",
            "category": "Web",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{request_smuggling}",
            "hint": "Используйте несоответствие в обработке Content-Length и Transfer-Encoding"
        },
        
        # Crypto задачи (15 задач)
        {
            "title": "Caesar Cipher",
            "description": "Расшифруйте сообщение, зашифрованное шифром Цезаря со сдвигом 13",
            "category": "Crypto",
            "difficulty": "Easy",
            "points": 100,
            "flag": "flag{caesar_rot13}",
            "hint": "ROT13 - это частный случай шифра Цезаря"
        },
        {
            "title": "Base64 Decoding",
            "description": "Декодируйте строку: ZmxhZ3tiYXNlNjRfZGVjb2RlfQ==",
            "category": "Crypto",
            "difficulty": "Easy",
            "points": 50,
            "flag": "flag{base64_decode}",
            "hint": "Используйте онлайн декодер Base64"
        },
        {
            "title": "Vigenère Cipher",
            "description": "Расшифруйте сообщение, зашифрованное шифром Виженера с ключом 'KEY'",
            "category": "Crypto",
            "difficulty": "Easy",
            "points": 150,
            "flag": "flag{vigenere_cipher}",
            "hint": "Повторяйте ключ для каждого символа"
        },
        {
            "title": "RSA - Маленький модуль",
            "description": "Взломайте RSA с маленьким модулем. n=3233, e=17, c=855",
            "category": "Crypto",
            "difficulty": "Medium",
            "points": 400,
            "flag": "flag{rsa_small_n}",
            "hint": "Попробуйте факторизовать n"
        },
        {
            "title": "AES ECB Mode",
            "description": "Взломайте AES в режиме ECB. Зашифрованный текст: 8b2e4f1a9c7d3e6b",
            "category": "Crypto",
            "difficulty": "Medium",
            "points": 500,
            "flag": "flag{aes_ecb_weak}",
            "hint": "ECB режим небезопасен для повторяющихся блоков"
        },
        {
            "title": "MD5 Collision",
            "description": "Найдите коллизию MD5 для строк 'hello' и 'world'",
            "category": "Crypto",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{md5_collision}",
            "hint": "Используйте известные коллизии MD5"
        },
        {
            "title": "Diffie-Hellman Key Exchange",
            "description": "Взломайте обмен ключами Диффи-Хеллмана. p=23, g=5, A=4, B=10",
            "category": "Crypto",
            "difficulty": "Medium",
            "points": 600,
            "flag": "flag{diffie_hellman_break}",
            "hint": "Найдите секретные ключи a и b"
        },
        {
            "title": "ElGamal Encryption",
            "description": "Взломайте шифрование Эль-Гамаля. p=97, g=5, y=44, c1=17, c2=23",
            "category": "Crypto",
            "difficulty": "Hard",
            "points": 700,
            "flag": "flag{elgamal_break}",
            "hint": "Найдите секретный ключ x"
        },
        {
            "title": "Elliptic Curve Cryptography",
            "description": "Взломайте ECC. Кривая: y² = x³ + 2x + 2 (mod 17), P=(5,1), Q=(10,6)",
            "category": "Crypto",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{ecc_break}",
            "hint": "Найдите дискретный логарифм"
        },
        {
            "title": "Side-Channel Attack",
            "description": "Используйте атаку по побочным каналам для извлечения ключа",
            "category": "Crypto",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{side_channel_attack}",
            "hint": "Анализируйте время выполнения операций"
        },
        {
            "title": "Padding Oracle Attack",
            "description": "Используйте атаку оракула заполнения для расшифровки AES-CBC",
            "category": "Crypto",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{padding_oracle}",
            "hint": "Используйте различия в ответах сервера"
        },
        {
            "title": "Frequency Analysis",
            "description": "Используйте частотный анализ для расшифровки зашифрованного текста",
            "category": "Crypto",
            "difficulty": "Easy",
            "points": 200,
            "flag": "flag{frequency_analysis}",
            "hint": "Самые частые буквы в английском: E, T, A, O, I, N"
        },
        {
            "title": "Playfair Cipher",
            "description": "Расшифруйте сообщение, зашифрованное шифром Плейфера с ключом 'MONARCHY'",
            "category": "Crypto",
            "difficulty": "Medium",
            "points": 300,
            "flag": "flag{playfair_cipher}",
            "hint": "Создайте таблицу 5x5 с ключом"
        },
        {
            "title": "Hill Cipher",
            "description": "Расшифруйте сообщение, зашифрованное шифром Хилла с матрицей 2x2",
            "category": "Crypto",
            "difficulty": "Medium",
            "points": 400,
            "flag": "flag{hill_cipher}",
            "hint": "Найдите обратную матрицу по модулю 26"
        },
        {
            "title": "One-Time Pad Reuse",
            "description": "Взломайте одноразовый блокнот при повторном использовании ключа",
            "category": "Crypto",
            "difficulty": "Hard",
            "points": 600,
            "flag": "flag{otp_reuse}",
            "hint": "XOR двух зашифрованных сообщений дает XOR открытых текстов"
        },
        
        # Reverse задачи (10 задач)
        {
            "title": "Simple Crackme",
            "description": "Найдите пароль для простой программы. Файл: crackme.exe",
            "category": "Reverse",
            "difficulty": "Easy",
            "points": 200,
            "flag": "flag{simple_crackme}",
            "hint": "Используйте strings для поиска строк"
        },
        {
            "title": "Anti-Debug Bypass",
            "description": "Обойдите защиту от отладки в программе. Файл: protected.exe",
            "category": "Reverse",
            "difficulty": "Medium",
            "points": 500,
            "flag": "flag{anti_debug_bypass}",
            "hint": "Используйте патчинг или NOP-инструкции"
        },
        {
            "title": "Packed Executable",
            "description": "Распакуйте исполняемый файл и найдите флаг. Файл: packed.exe",
            "category": "Reverse",
            "difficulty": "Medium",
            "points": 600,
            "flag": "flag{packed_unpacked}",
            "hint": "Используйте UPX или другие упаковщики"
        },
        {
            "title": "Obfuscated Code",
            "description": "Декомпилируйте обфусцированный код и найдите флаг",
            "category": "Reverse",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{obfuscated_code}",
            "hint": "Используйте IDA Pro или Ghidra"
        },
        {
            "title": "VM Protection",
            "description": "Обойдите защиту виртуальной машины в программе",
            "category": "Reverse",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{vm_protection}",
            "hint": "Анализируйте виртуальные инструкции"
        },
        {
            "title": "Code Obfuscation",
            "description": "Декомпилируйте код с множественными уровнями обфускации",
            "category": "Reverse",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{multi_obfuscation}",
            "hint": "Используйте динамический анализ"
        },
        {
            "title": "Anti-Analysis Techniques",
            "description": "Обойдите различные техники защиты от анализа",
            "category": "Reverse",
            "difficulty": "Medium",
            "points": 700,
            "flag": "flag{anti_analysis}",
            "hint": "Используйте эмуляцию или патчинг"
        },
        {
            "title": "Custom Encryption",
            "description": "Найдите и взломайте пользовательский алгоритм шифрования",
            "category": "Reverse",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{custom_encryption}",
            "hint": "Анализируйте алгоритм пошагово"
        },
        {
            "title": "Malware Analysis",
            "description": "Проанализируйте образец вредоносного ПО и найдите флаг",
            "category": "Reverse",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{malware_analysis}",
            "hint": "Используйте песочницу для безопасного анализа"
        },
        {
            "title": "Firmware Reverse",
            "description": "Проанализируйте прошивку устройства и найдите флаг",
            "category": "Reverse",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{firmware_reverse}",
            "hint": "Используйте binwalk для извлечения файлов"
        },
        
        # Forensics задачи (10 задач)
        {
            "title": "Deleted File Recovery",
            "description": "Восстановите удаленный файл из образа диска. Файл: disk.img",
            "category": "Forensics",
            "difficulty": "Easy",
            "points": 200,
            "flag": "flag{deleted_file_recovery}",
            "hint": "Используйте testdisk или photorec"
        },
        {
            "title": "Memory Dump Analysis",
            "description": "Проанализируйте дамп памяти и найдите флаг. Файл: memory.dmp",
            "category": "Forensics",
            "difficulty": "Medium",
            "points": 500,
            "flag": "flag{memory_dump_analysis}",
            "hint": "Используйте Volatility Framework"
        },
        {
            "title": "Network Traffic Analysis",
            "description": "Проанализируйте сетевой трафик и найдите скрытые данные. Файл: traffic.pcap",
            "category": "Forensics",
            "difficulty": "Medium",
            "points": 400,
            "flag": "flag{network_traffic_analysis}",
            "hint": "Используйте Wireshark для анализа пакетов"
        },
        {
            "title": "Steganography in Images",
            "description": "Найдите скрытое сообщение в изображении. Файл: image.jpg",
            "category": "Forensics",
            "difficulty": "Easy",
            "points": 150,
            "flag": "flag{steganography_image}",
            "hint": "Используйте steghide или stegsolve"
        },
        {
            "title": "File Carving",
            "description": "Извлеките файлы из неструктурированных данных. Файл: raw_data.bin",
            "category": "Forensics",
            "difficulty": "Medium",
            "points": 300,
            "flag": "flag{file_carving}",
            "hint": "Используйте binwalk или foremost"
        },
        {
            "title": "Timeline Analysis",
            "description": "Создайте временную линию событий из логов системы",
            "category": "Forensics",
            "difficulty": "Hard",
            "points": 600,
            "flag": "flag{timeline_analysis}",
            "hint": "Используйте log2timeline или аналогичные инструменты"
        },
        {
            "title": "Registry Analysis",
            "description": "Проанализируйте реестр Windows и найдите следы активности",
            "category": "Forensics",
            "difficulty": "Medium",
            "points": 400,
            "flag": "flag{registry_analysis}",
            "hint": "Используйте Registry Explorer или RegRipper"
        },
        {
            "title": "Mobile Forensics",
            "description": "Проанализируйте дамп мобильного устройства и найдите флаг",
            "category": "Forensics",
            "difficulty": "Hard",
            "points": 700,
            "flag": "flag{mobile_forensics}",
            "hint": "Используйте Cellebrite или Autopsy"
        },
        {
            "title": "Encrypted Container",
            "description": "Взломайте зашифрованный контейнер и найдите флаг",
            "category": "Forensics",
            "difficulty": "Hard",
            "points": 800,
            "flag": "flag{encrypted_container}",
            "hint": "Используйте John the Ripper или hashcat"
        },
        {
            "title": "Anti-Forensics Techniques",
            "description": "Обойдите техники противодействия форензике",
            "category": "Forensics",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{anti_forensics}",
            "hint": "Используйте специализированные инструменты восстановления"
        },
        
        # PWN задачи (5 задач)
        {
            "title": "Buffer Overflow - Basic",
            "description": "Используйте переполнение буфера для получения shell. Файл: vuln",
            "category": "PWN",
            "difficulty": "Easy",
            "points": 300,
            "flag": "flag{buffer_overflow_basic}",
            "hint": "Используйте gdb для отладки"
        },
        {
            "title": "ROP Chain",
            "description": "Создайте ROP-цепочку для обхода DEP. Файл: rop_challenge",
            "category": "PWN",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{rop_chain}",
            "hint": "Используйте ROPgadget для поиска гаджетов"
        },
        {
            "title": "Format String Vulnerability",
            "description": "Используйте уязвимость форматной строки для чтения памяти",
            "category": "PWN",
            "difficulty": "Medium",
            "points": 500,
            "flag": "flag{format_string}",
            "hint": "Используйте %x для чтения стека"
        },
        {
            "title": "Heap Exploitation",
            "description": "Используйте уязвимости кучи для получения RCE",
            "category": "PWN",
            "difficulty": "Hard",
            "points": 900,
            "flag": "flag{heap_exploitation}",
            "hint": "Используйте fastbin attack или tcache poisoning"
        },
        {
            "title": "Kernel Exploitation",
            "description": "Используйте уязвимость ядра для получения root-прав",
            "category": "PWN",
            "difficulty": "Hard",
            "points": 1000,
            "flag": "flag{kernel_exploitation}",
            "hint": "Используйте ROP в пространстве ядра"
        }
    ]
    
    for task_data in tasks_data:
        task = Task(**task_data)
        db.add(task)
    
    db.commit()
    print(f"Создано {len(tasks_data)} задач")

if __name__ == "__main__":
    create_tasks()