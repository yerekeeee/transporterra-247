from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, Task
import random

# Создаем таблицы
Base.metadata.create_all(bind=engine)

def create_tasks():
    db = SessionLocal()
    
    # Очищаем существующие задачи
    db.query(Task).delete()
    
    tasks_data = [
        # WEB задачи (20 задач)
        {
            "title": "Простая SQL инъекция",
            "description": "Найдите способ получить доступ к базе данных через форму входа. Подсказка: попробуйте использовать кавычки.",
            "category": "web",
            "difficulty": "easy",
            "points": 100,
            "flag": "flag{sql_injection_basics}",
            "file_url": None
        },
        {
            "title": "XSS атака",
            "description": "Внедрите JavaScript код в поле комментария, чтобы выполнить alert('XSS').",
            "category": "web",
            "difficulty": "easy",
            "points": 100,
            "flag": "flag{xss_alert_success}",
            "file_url": None
        },
        {
            "title": "LFI - Local File Inclusion",
            "description": "Используйте уязвимость LFI для чтения файла /etc/passwd. Параметр file в URL принимает путь к файлу.",
            "category": "web",
            "difficulty": "easy",
            "points": 150,
            "flag": "flag{lfi_passwd_read}",
            "file_url": None
        },
        {
            "title": "RFI - Remote File Inclusion",
            "description": "Используйте RFI для выполнения удаленного PHP кода. Сервер загружает файлы по URL.",
            "category": "web",
            "difficulty": "medium",
            "points": 300,
            "flag": "flag{rfi_remote_execution}",
            "file_url": None
        },
        {
            "title": "CSRF атака",
            "description": "Создайте CSRF атаку для изменения пароля администратора. Форма не защищена от CSRF.",
            "category": "web",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{csrf_password_changed}",
            "file_url": None
        },
        {
            "title": "XXE атака",
            "description": "Используйте XXE для чтения файла /etc/hostname через XML парсер.",
            "category": "web",
            "difficulty": "medium",
            "points": 500,
            "flag": "flag{xxe_hostname_read}",
            "file_url": None
        },
        {
            "title": "NoSQL инъекция",
            "description": "Обойдите аутентификацию используя NoSQL инъекцию в MongoDB.",
            "category": "web",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{nosql_auth_bypass}",
            "file_url": None
        },
        {
            "title": "SSTI - Server Side Template Injection",
            "description": "Используйте SSTI для выполнения команд на сервере через Jinja2 шаблоны.",
            "category": "web",
            "difficulty": "hard",
            "points": 800,
            "flag": "flag{ssti_command_execution}",
            "file_url": None
        },
        {
            "title": "Deserialization атака",
            "description": "Эксплуатируйте небезопасную десериализацию Python pickle для выполнения RCE.",
            "category": "web",
            "difficulty": "hard",
            "points": 1000,
            "flag": "flag{pickle_rce_success}",
            "file_url": None
        },
        {
            "title": "JWT атака",
            "description": "Взломайте JWT токен, изменив алгоритм подписи на 'none'.",
            "category": "web",
            "difficulty": "medium",
            "points": 350,
            "flag": "flag{jwt_none_algorithm}",
            "file_url": None
        },
        {
            "title": "IDOR - Insecure Direct Object Reference",
            "description": "Используйте IDOR для доступа к чужим приватным сообщениям, изменив ID в URL.",
            "category": "web",
            "difficulty": "easy",
            "points": 200,
            "flag": "flag{idor_private_access}",
            "file_url": None
        },
        {
            "title": "Race Condition",
            "description": "Используйте race condition для получения двойного бонуса при покупке.",
            "category": "web",
            "difficulty": "hard",
            "points": 700,
            "flag": "flag{race_condition_double_bonus}",
            "file_url": None
        },
        {
            "title": "HTTP Request Smuggling",
            "description": "Используйте HTTP Request Smuggling для обхода WAF и доступа к админ панели.",
            "category": "web",
            "difficulty": "hard",
            "points": 900,
            "flag": "flag{http_smuggling_admin_access}",
            "file_url": None
        },
        {
            "title": "GraphQL инъекция",
            "description": "Используйте GraphQL инъекцию для получения данных всех пользователей.",
            "category": "web",
            "difficulty": "medium",
            "points": 450,
            "flag": "flag{graphql_injection_all_users}",
            "file_url": None
        },
        {
            "title": "WebSocket атака",
            "description": "Используйте WebSocket для выполнения SQL инъекции в реальном времени.",
            "category": "web",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{websocket_sql_injection}",
            "file_url": None
        },
        {
            "title": "SSRF - Server Side Request Forgery",
            "description": "Используйте SSRF для доступа к внутренним сервисам через параметр URL.",
            "category": "web",
            "difficulty": "medium",
            "points": 500,
            "flag": "flag{ssrf_internal_access}",
            "file_url": None
        },
        {
            "title": "HTTP Parameter Pollution",
            "description": "Используйте HPP для обхода валидации и получения административных привилегий.",
            "category": "web",
            "difficulty": "medium",
            "points": 350,
            "flag": "flag{hpp_admin_privileges}",
            "file_url": None
        },
        {
            "title": "LDAP инъекция",
            "description": "Используйте LDAP инъекцию для обхода аутентификации в корпоративной системе.",
            "category": "web",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{ldap_injection_bypass}",
            "file_url": None
        },
        {
            "title": "XML External Entity (XXE) Blind",
            "description": "Используйте слепую XXE атаку для извлечения данных через DNS запросы.",
            "category": "web",
            "difficulty": "hard",
            "points": 600,
            "flag": "flag{xxe_blind_dns_exfiltration}",
            "file_url": None
        },
        {
            "title": "Web Cache Poisoning",
            "description": "Используйте отравление кэша для доставки вредоносного контента пользователям.",
            "category": "web",
            "difficulty": "hard",
            "points": 800,
            "flag": "flag{cache_poisoning_malicious_content}",
            "file_url": None
        },
        
        # CRYPTO задачи (15 задач)
        {
            "title": "Шифр Цезаря",
            "description": "Расшифруйте сообщение, зашифрованное шифром Цезаря со сдвигом 13: 'Gur zlfgrel vf va gur pbagrag'",
            "category": "crypto",
            "difficulty": "easy",
            "points": 100,
            "flag": "flag{the_mystery_is_in_the_content}",
            "file_url": None
        },
        {
            "title": "Base64 декодирование",
            "description": "Декодируйте строку Base64: 'ZmxhZ3t0aGlzX2lzX2Jhc2U2NH0='",
            "category": "crypto",
            "difficulty": "easy",
            "points": 50,
            "flag": "flag{this_is_base64}",
            "file_url": None
        },
        {
            "title": "ROT13",
            "description": "Примените ROT13 к строке: 'synt{guvf_vf_ebg13}'",
            "category": "crypto",
            "difficulty": "easy",
            "points": 50,
            "flag": "flag{this_is_rot13}",
            "file_url": None
        },
        {
            "title": "Шифр Виженера",
            "description": "Расшифруйте сообщение, зашифрованное шифром Виженера с ключом 'KEY': 'Rijvs Uyvj'",
            "category": "crypto",
            "difficulty": "easy",
            "points": 150,
            "flag": "flag{vigenere_cipher}",
            "file_url": None
        },
        {
            "title": "XOR шифрование",
            "description": "Расшифруйте XOR с ключом 0x42: '0x2a0x2b0x2c0x2d'",
            "category": "crypto",
            "difficulty": "easy",
            "points": 200,
            "flag": "flag{xor_encryption}",
            "file_url": None
        },
        {
            "title": "RSA с маленьким модулем",
            "description": "Взломайте RSA с маленьким модулем n=3233, e=17. Зашифрованное сообщение: 2790",
            "category": "crypto",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{rsa_small_modulus}",
            "file_url": None
        },
        {
            "title": "AES ECB режим",
            "description": "Взломайте AES в режиме ECB, используя уязвимость повторяющихся блоков.",
            "category": "crypto",
            "difficulty": "medium",
            "points": 500,
            "flag": "flag{aes_ecb_weakness}",
            "file_url": None
        },
        {
            "title": "MD5 коллизия",
            "description": "Найдите коллизию MD5 для строк 'hello' и 'world'.",
            "category": "crypto",
            "difficulty": "hard",
            "points": 800,
            "flag": "flag{md5_collision_found}",
            "file_url": None
        },
        {
            "title": "Differential Cryptanalysis",
            "description": "Используйте дифференциальный криптоанализ для взлома DES.",
            "category": "crypto",
            "difficulty": "hard",
            "points": 1000,
            "flag": "flag{differential_cryptanalysis_des}",
            "file_url": None
        },
        {
            "title": "Timing Attack",
            "description": "Используйте атаку по времени для извлечения ключа из HMAC.",
            "category": "crypto",
            "difficulty": "hard",
            "points": 900,
            "flag": "flag{timing_attack_hmac_key}",
            "file_url": None
        },
        {
            "title": "Padding Oracle Attack",
            "description": "Используйте Padding Oracle атаку для расшифровки AES-CBC.",
            "category": "crypto",
            "difficulty": "hard",
            "points": 700,
            "flag": "flag{padding_oracle_aes_cbc}",
            "file_url": None
        },
        {
            "title": "Frequency Analysis",
            "description": "Используйте частотный анализ для расшифровки моноалфавитного шифра.",
            "category": "crypto",
            "difficulty": "medium",
            "points": 300,
            "flag": "flag{frequency_analysis_monoalphabetic}",
            "file_url": None
        },
        {
            "title": "Hill Cipher",
            "description": "Взломайте шифр Хилла с известной открытой частью текста.",
            "category": "crypto",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{hill_cipher_known_plaintext}",
            "file_url": None
        },
        {
            "title": "ElGamal Signature Forgery",
            "description": "Подделайте подпись ElGamal используя слабость в генерации случайных чисел.",
            "category": "crypto",
            "difficulty": "hard",
            "points": 800,
            "flag": "flag{elgamal_signature_forgery}",
            "file_url": None
        },
        {
            "title": "Side Channel Attack",
            "description": "Используйте атаку по побочным каналам для извлечения ключа RSA.",
            "category": "crypto",
            "difficulty": "hard",
            "points": 1000,
            "flag": "flag{side_channel_rsa_key}",
            "file_url": None
        },
        
        # REVERSE задачи (10 задач)
        {
            "title": "Простой crackme",
            "description": "Найдите правильный пароль для программы crackme. Подсказка: пароль состоит из 8 символов.",
            "category": "reverse",
            "difficulty": "easy",
            "points": 200,
            "flag": "flag{password123}",
            "file_url": "/static/files/crackme1.exe"
        },
        {
            "title": "Обфускация строк",
            "description": "Программа скрывает строки с помощью XOR. Найдите скрытое сообщение.",
            "category": "reverse",
            "difficulty": "easy",
            "points": 250,
            "flag": "flag{obfuscated_strings}",
            "file_url": "/static/files/obfuscated.exe"
        },
        {
            "title": "Антиотладка",
            "description": "Обойдите защиту от отладки и найдите секретный ключ.",
            "category": "reverse",
            "difficulty": "medium",
            "points": 500,
            "flag": "flag{anti_debug_bypassed}",
            "file_url": "/static/files/antidebug.exe"
        },
        {
            "title": "Packed executable",
            "description": "Распакуйте исполняемый файл и найдите скрытый функционал.",
            "category": "reverse",
            "difficulty": "medium",
            "points": 600,
            "flag": "flag{packed_executable_unpacked}",
            "file_url": "/static/files/packed.exe"
        },
        {
            "title": "VM Protection",
            "description": "Обойдите виртуальную машину защиты и извлеките оригинальный код.",
            "category": "reverse",
            "difficulty": "hard",
            "points": 800,
            "flag": "flag{vm_protection_bypassed}",
            "file_url": "/static/files/vm_protected.exe"
        },
        {
            "title": "Code Obfuscation",
            "description": "Деобфусцируйте код и найдите алгоритм генерации ключа.",
            "category": "reverse",
            "difficulty": "medium",
            "points": 450,
            "flag": "flag{code_deobfuscated}",
            "file_url": "/static/files/obfuscated_code.exe"
        },
        {
            "title": "DLL Injection",
            "description": "Используйте DLL инъекцию для перехвата API вызовов и извлечения данных.",
            "category": "reverse",
            "difficulty": "hard",
            "points": 700,
            "flag": "flag{dll_injection_success}",
            "file_url": "/static/files/target_process.exe"
        },
        {
            "title": "Binary Patching",
            "description": "Исправьте бинарный файл, чтобы обойти проверку лицензии.",
            "category": "reverse",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{binary_patched_license}",
            "file_url": "/static/files/licensed_program.exe"
        },
        {
            "title": "ROP Chain",
            "description": "Создайте ROP цепочку для обхода DEP и выполнения shellcode.",
            "category": "reverse",
            "difficulty": "hard",
            "points": 900,
            "flag": "flag{rop_chain_dep_bypass}",
            "file_url": "/static/files/rop_target.exe"
        },
        {
            "title": "Code Virtualization",
            "description": "Обратите виртуализацию кода и восстановите оригинальную логику.",
            "category": "reverse",
            "difficulty": "hard",
            "points": 1000,
            "flag": "flag{code_virtualization_reversed}",
            "file_url": "/static/files/virtualized_code.exe"
        },
        
        # FORENSICS задачи (8 задач)
        {
            "title": "Анализ дампа памяти",
            "description": "Проанализируйте дамп памяти и найдите скрытые процессы.",
            "category": "forensics",
            "difficulty": "easy",
            "points": 200,
            "flag": "flag{hidden_process_found}",
            "file_url": "/static/files/memory.dmp"
        },
        {
            "title": "Восстановление удаленных файлов",
            "description": "Восстановите удаленные файлы из файловой системы NTFS.",
            "category": "forensics",
            "difficulty": "easy",
            "points": 250,
            "flag": "flag{deleted_files_recovered}",
            "file_url": "/static/files/ntfs_image.img"
        },
        {
            "title": "Анализ сетевого трафика",
            "description": "Проанализируйте PCAP файл и найдите подозрительную активность.",
            "category": "forensics",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{suspicious_traffic_analyzed}",
            "file_url": "/static/files/network_traffic.pcap"
        },
        {
            "title": "Стеганография в изображениях",
            "description": "Найдите скрытое сообщение в изображении, используя LSB стеганографию.",
            "category": "forensics",
            "difficulty": "medium",
            "points": 350,
            "flag": "flag{lsb_steganography_found}",
            "file_url": "/static/files/hidden_image.png"
        },
        {
            "title": "Анализ реестра Windows",
            "description": "Проанализируйте дамп реестра и найдите следы вредоносного ПО.",
            "category": "forensics",
            "difficulty": "medium",
            "points": 500,
            "flag": "flag{malware_registry_traces}",
            "file_url": "/static/files/registry_hive.dat"
        },
        {
            "title": "Timeline анализ",
            "description": "Создайте временную линию событий и найдите аномалии в системе.",
            "category": "forensics",
            "difficulty": "hard",
            "points": 600,
            "flag": "flag{timeline_anomaly_detected}",
            "file_url": "/static/files/system_timeline.csv"
        },
        {
            "title": "Анализ метаданных",
            "description": "Извлеките скрытые метаданные из документов и найдите компрометирующую информацию.",
            "category": "forensics",
            "difficulty": "medium",
            "points": 300,
            "flag": "flag{metadata_extracted}",
            "file_url": "/static/files/sensitive_document.pdf"
        },
        {
            "title": "Анализ файловой системы",
            "description": "Проанализируйте поврежденную файловую систему и восстановите критически важные данные.",
            "category": "forensics",
            "difficulty": "hard",
            "points": 700,
            "flag": "flag{corrupted_fs_recovered}",
            "file_url": "/static/files/corrupted_fs.img"
        },
        
        # PWN задачи (7 задач)
        {
            "title": "Buffer Overflow",
            "description": "Используйте переполнение буфера для получения контроля над выполнением программы.",
            "category": "pwn",
            "difficulty": "easy",
            "points": 300,
            "flag": "flag{buffer_overflow_exploited}",
            "file_url": "/static/files/bof_program"
        },
        {
            "title": "Format String Vulnerability",
            "description": "Используйте уязвимость форматной строки для чтения памяти и выполнения кода.",
            "category": "pwn",
            "difficulty": "medium",
            "points": 500,
            "flag": "flag{format_string_exploited}",
            "file_url": "/static/files/format_string_program"
        },
        {
            "title": "Heap Overflow",
            "description": "Используйте переполнение кучи для модификации метаданных и получения RCE.",
            "category": "pwn",
            "difficulty": "hard",
            "points": 800,
            "flag": "flag{heap_overflow_exploited}",
            "file_url": "/static/files/heap_overflow_program"
        },
        {
            "title": "ROP Chain",
            "description": "Создайте ROP цепочку для обхода ASLR и DEP.",
            "category": "pwn",
            "difficulty": "hard",
            "points": 900,
            "flag": "flag{rop_chain_aslr_dep_bypass}",
            "file_url": "/static/files/rop_target_program"
        },
        {
            "title": "Integer Overflow",
            "description": "Используйте переполнение целых чисел для обхода проверок и получения привилегий.",
            "category": "pwn",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{integer_overflow_exploited}",
            "file_url": "/static/files/integer_overflow_program"
        },
        {
            "title": "Use After Free",
            "description": "Используйте уязвимость Use After Free для получения произвольного выполнения кода.",
            "category": "pwn",
            "difficulty": "hard",
            "points": 700,
            "flag": "flag{use_after_free_exploited}",
            "file_url": "/static/files/uaf_program"
        },
        {
            "title": "Kernel Exploitation",
            "description": "Эксплуатируйте уязвимость в ядре для получения root привилегий.",
            "category": "pwn",
            "difficulty": "hard",
            "points": 1000,
            "flag": "flag{kernel_exploitation_root}",
            "file_url": "/static/files/kernel_module.ko"
        },
        
        # OSINT задачи (5 задач)
        {
            "title": "Социальные сети",
            "description": "Найдите информацию о пользователе по его профилю в социальных сетях.",
            "category": "osint",
            "difficulty": "easy",
            "points": 150,
            "flag": "flag{social_media_osint}",
            "file_url": None
        },
        {
            "title": "Поиск по метаданным",
            "description": "Используйте метаданные изображений для определения местоположения.",
            "category": "osint",
            "difficulty": "medium",
            "points": 300,
            "flag": "flag{metadata_geolocation}",
            "file_url": "/static/files/photo_with_metadata.jpg"
        },
        {
            "title": "Анализ доменов",
            "description": "Проанализируйте домен и найдите связанные поддомены и сервисы.",
            "category": "osint",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{domain_analysis_subdomains}",
            "file_url": None
        },
        {
            "title": "Поиск в открытых источниках",
            "description": "Найдите утечки данных и компрометирующую информацию в открытых источниках.",
            "category": "osint",
            "difficulty": "hard",
            "points": 600,
            "flag": "flag{open_source_intelligence}",
            "file_url": None
        },
        {
            "title": "Анализ цифровых следов",
            "description": "Проследите цифровые следы пользователя через различные платформы.",
            "category": "osint",
            "difficulty": "hard",
            "points": 500,
            "flag": "flag{digital_footprint_traced}",
            "file_url": None
        },
        
        # STEGO задачи (5 задач)
        {
            "title": "LSB стеганография",
            "description": "Найдите скрытое сообщение в изображении, используя LSB стеганографию.",
            "category": "stego",
            "difficulty": "easy",
            "points": 200,
            "flag": "flag{lsb_steganography_message}",
            "file_url": "/static/files/lsb_image.png"
        },
        {
            "title": "DCT стеганография",
            "description": "Извлеките скрытые данные из JPEG изображения, используя DCT коэффициенты.",
            "category": "stego",
            "difficulty": "medium",
            "points": 350,
            "flag": "flag{dct_steganography_jpeg}",
            "file_url": "/static/files/dct_image.jpg"
        },
        {
            "title": "Аудио стеганография",
            "description": "Найдите скрытое сообщение в аудиофайле, используя спектральный анализ.",
            "category": "stego",
            "difficulty": "medium",
            "points": 400,
            "flag": "flag{audio_steganography_spectral}",
            "file_url": "/static/files/hidden_audio.wav"
        },
        {
            "title": "Видео стеганография",
            "description": "Извлеките скрытые кадры из видеофайла, используя временную стеганографию.",
            "category": "stego",
            "difficulty": "hard",
            "points": 600,
            "flag": "flag{video_steganography_temporal}",
            "file_url": "/static/files/hidden_video.mp4"
        },
        {
            "title": "Полиномиальная стеганография",
            "description": "Используйте полиномиальную стеганографию для извлечения скрытых данных из изображения.",
            "category": "stego",
            "difficulty": "hard",
            "points": 700,
            "flag": "flag{polynomial_steganography_advanced}",
            "file_url": "/static/files/polynomial_image.png"
        }
    ]
    
    for task_data in tasks_data:
        task = Task(**task_data)
        db.add(task)
    
    db.commit()
    print(f"Создано {len(tasks_data)} задач")
    db.close()

if __name__ == "__main__":
    create_tasks()