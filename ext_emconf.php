<?php

$EM_CONF[$_EXTKEY] = [
    'title' => 'xmas',
    'description' => 'Brings the holiday spirit to your TYPO3 website with selectable festive animations (falling snow, flying Santa sleigh, waving Santa), light/dark themes, and an optional holiday modal.',
    'category' => 'fe',
    'constraints' => [
        'depends' => [
            'typo3' => '12.4.0-14.9.99',
            'fluid' => '12.4.0-14.9.99',
        ],
        'conflicts' => [],
        'suggests' => [],
    ],
    'state' => 'stable',
    'author' => 'Team NorthbridgeNet',
    'author_email' => 'info@northbridgenet.com',
    'author_company' => 'NorthbridgeNet',
    'version' => '1.3.0',
];
