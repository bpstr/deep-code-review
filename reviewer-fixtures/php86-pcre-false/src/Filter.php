<?php
/** @param list<string> $labels Raw imported labels, possibly invalid UTF-8. */
function matchingLabels(array $labels): array {
    return array_values(preg_grep("/^a/u", $labels));
}
