"use client";

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function PreviousMessagesDialog({
	open,
	onClose,
	messages = [],
}) {
	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md border-white/20 bg-[var(--background-primary)]">
				<DialogHeader>
					<DialogTitle>Previous Introductory Messages</DialogTitle>
				</DialogHeader>

				<ScrollArea className="h-[50vh] py-4">
					<div className="">
						{messages.length > 0 ? (
							messages.map((message, index) => (
								<div key={index} className="space-y-2">
									<div className="bg-muted p-4 rounded-md">
										<p dangerouslySetInnerHTML={{ __html: message }} />
									</div>
									{index < messages.length - 1 && (
										<hr className="border-t border-white/20" />
									)}
								</div>
							))
						) : (
							<div className="text-center py-8 text-muted-foreground">
								<p>No previous messages found</p>
							</div>
						)}
					</div>
				</ScrollArea>

				<DialogFooter>
					<Button
						variant="secondary"
						onClick={onClose}
						className="bg-orange-500/50 hover:bg-orange-500 cursor-pointer"
					>
						Close
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
