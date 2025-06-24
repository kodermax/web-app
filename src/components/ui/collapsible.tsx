"use client"

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"

/**
 * A thin wrapper around @radix-ui/react-collapsible that provides
 * named exports expected throughout the codebase.
 *
 * Usage example:
 *  <Collapsible>
 *    <CollapsibleTrigger>Open</CollapsibleTrigger>
 *    <CollapsibleContent>Hidden content</CollapsibleContent>
 *  </Collapsible>
 */
const Collapsible = CollapsiblePrimitive.Root
const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger
const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
