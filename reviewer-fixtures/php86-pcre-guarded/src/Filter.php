<?php
/** @param list<string> $labels Raw imported labels, possibly invalid UTF-8. */
function matchingLabels(array $labels): array {
    $matched = preg_grep("/^a/u", $labels);
    if ($matched === false) { throw new RuntimeException("Invalid label encoding or regex failure"); }
    return array_values($matched);
}
