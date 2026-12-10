<?php

require_once __DIR__ . "/config/gemini.php";

header("Content-Type: text/plain; charset=utf-8");

$prompt = "Jawab satu kata saja: OK";

$result = geminiGenerate($prompt);

echo "STATUS: " . ($result["status"] ?? "0") . PHP_EOL;
echo "HASIL:" . PHP_EOL;
echo $result["text"] ?? $result["message"] ?? "Tidak ada hasil.";