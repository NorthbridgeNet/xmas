<?php

defined('TYPO3') or die('Access denied.');

(static function (): void {
    $extensionKey = 'xmas';

    \TYPO3\CMS\Core\Utility\ExtensionManagementUtility::addStaticFile(
        $extensionKey,
        'Configuration/TypoScript',
        'xmas'
    );
})();
