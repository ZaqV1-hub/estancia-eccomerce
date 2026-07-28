<?php
//htaccess
$baseUrl=substr($_SERVER['PHP_SELF'],0,strpos($_SERVER['PHP_SELF'],'/public/index.php'));
define('BASE_URL', $baseUrl);
if(substr($_SERVER['REQUEST_URI'],0,strlen(BASE_URL.'/public/')) == BASE_URL.'/public/'){
	$urlRedir = BASE_URL."/".substr($_SERVER['REQUEST_URI'], strlen(BASE_URL.'/public/'));
	header("Location:".$urlRedir);
	exit();
}

$maintenanceFile = dirname(__FILE__) . '/../maintenance.flag';
if (file_exists($maintenanceFile)) {
    header('HTTP/1.1 503 Service Unavailable');
    header('Retry-After: 3600');
    readfile(dirname(__FILE__) . '/../../manutencao.html');
    exit();
}


// Define path to application directory
defined('APPLICATION_PATH')
    || define('APPLICATION_PATH', realpath(dirname(__FILE__) . '/../application'));

// Define application environment
$env = 'development';
if(file_exists('production.env')) {
	$env = 'production';
}elseif(file_exists('testing.env')){
    $env = 'testing';
}

defined('APPLICATION_ENV')
    || define('APPLICATION_ENV', $env);

$iniOverrides = array();
$iniPath = APPLICATION_PATH . '/configs/application.ini';
$envSections = array($env, $env . ' : production', 'production');
if (is_readable($iniPath)) {
    $currentSection = '';
    foreach (file($iniPath) as $rawLine) {
        $line = trim($rawLine);
        if ($line === '' || $line[0] === ';' || $line[0] === '#') {
            continue;
        }
        if (strpos($line, '//') === 0) {
            continue;
        }
        if ($line[0] === '[' && substr($line, -1) === ']') {
            $currentSection = trim($line, '[]');
            continue;
        }
        if (!in_array($currentSection, $envSections, true)) {
            continue;
        }
        if (strpos($line, '=') === false) {
            continue;
        }
        list($key, $value) = array_map('trim', explode('=', $line, 2));
        $value = trim($value, "\"'");
        $iniOverrides[$key] = $value;
    }
}

$iniValue = function($key, $fallback = null) use ($iniOverrides) {
    $val = isset($iniOverrides[$key]) ? $iniOverrides[$key] : null;
    return ($val !== null && $val !== '') ? $val : $fallback;
};

$siteBaseUrlEnv = getenv('SITE_BASE_URL');
if (!$siteBaseUrlEnv) {
    $siteBaseUrlEnv = getenv('WP_SITE_BASE_URL');
}
if (!$siteBaseUrlEnv) {
    $siteBaseUrlEnv = $iniValue('site.base_url');
}
if (!$siteBaseUrlEnv) {
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443) ||
        (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');
    $scheme = $https ? 'https' : 'http';
    $host = isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : (isset($_SERVER['SERVER_NAME']) ? $_SERVER['SERVER_NAME'] : '');
    if ($host !== '') {
        $siteBaseUrlEnv = $scheme . '://' . $host;
    }
}
$siteBaseUrlEnv = rtrim($siteBaseUrlEnv, '/');
defined('SITE_BASE_URL')
    || define('SITE_BASE_URL', $siteBaseUrlEnv);

// Database constants can be overridden via environment variables for local setups
defined('INGRESSO_DB_HOST')
    || define('INGRESSO_DB_HOST', getenv('INGRESSO_DB_HOST') ?: $iniValue('ingresso.db.host', 'localhost'));
defined('INGRESSO_DB_USER')
    || define('INGRESSO_DB_USER', getenv('INGRESSO_DB_USER') ?: $iniValue('ingresso.db.user', 'clrincao_geral'));
defined('INGRESSO_DB_PASSWORD')
    || define('INGRESSO_DB_PASSWORD', getenv('INGRESSO_DB_PASSWORD') ?: $iniValue('ingresso.db.password', 'clrincao'));
defined('INGRESSO_DB_NAME')
    || define('INGRESSO_DB_NAME', getenv('INGRESSO_DB_NAME') ?: $iniValue('ingresso.db.name', 'clrincao_sistema'));

defined('TICKET_API_DB_HOST')
    || define('TICKET_API_DB_HOST', getenv('TICKET_API_DB_HOST') ?: $iniValue('tickets.api.db.host', 'localhost'));
defined('TICKET_API_DB_USER')
    || define('TICKET_API_DB_USER', getenv('TICKET_API_DB_USER') ?: $iniValue('tickets.api.db.user', ''));
defined('TICKET_API_DB_PASSWORD')
    || define('TICKET_API_DB_PASSWORD', getenv('TICKET_API_DB_PASSWORD') ?: $iniValue('tickets.api.db.password', ''));
defined('TICKET_API_DB_NAME')
    || define('TICKET_API_DB_NAME', getenv('TICKET_API_DB_NAME') ?: $iniValue('tickets.api.db.name', 'rincao_painel'));
defined('TICKET_API_DB_PORT')
    || define('TICKET_API_DB_PORT', (int) (getenv('TICKET_API_DB_PORT') ?: $iniValue('tickets.api.db.port', 5432)));

// Ensure library/ is on include_path
set_include_path(implode(PATH_SEPARATOR, array(
    realpath(APPLICATION_PATH . '/../library'),
	realpath(APPLICATION_PATH . '/models'),
    realpath(APPLICATION_PATH . '/services'),
    get_include_path(),
)));

/** Zend_Application */
require_once 'Zend/Application.php';

// Create application, bootstrap, and run
$application = new Zend_Application(
    APPLICATION_ENV,
    APPLICATION_PATH . '/configs/application.ini'
);

$application->bootstrap()
            ->run();
