import React from "react";
import {
	FileText,
	BarChart2,
	UserCheck,
	Scale,
	Video,
	Folder,
} from "lucide-react";
import "./FolderCard.css";

const FolderCard = ({ folder, onClick }) => {
	// Get the appropriate icon based on folder type
	const getIcon = () => {
		const iconSize = 35;

		switch (folder?.icon) {
			case "presentation":
				return <FileText size={iconSize} className="text-orange-500" />;
			case "chart":
				return <BarChart2 size={iconSize} className="text-blue-500" />;
			case "identity":
				return <UserCheck size={iconSize} className="text-green-500" />;
			case "legal":
				return <Scale size={iconSize} className="text-purple-500" />;
			case "video":
				return <Video size={iconSize} className="text-red-500" />;
			default:
				return <Folder size={iconSize} className="text-gray-400" />;
		}
	};

	return (
		<div
			className="folder-container hover:translate-y-[-3px]"
			onClick={onClick}
		>
			<div className="folder-back"></div>

			<div className="folder-front">
				<div className="folder-icon-container">
					{getIcon()}
					<div className="folder-badge">{folder?.count || 0}</div>
				</div>
				<div className="folder-label">{folder?.name || "Folder Name"}</div>
			</div>
		</div>
	);
};

export default FolderCard;
