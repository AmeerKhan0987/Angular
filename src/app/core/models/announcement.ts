export interface Announcement {
id: number;
title: string;
body: string;
date: string;
priority: 'low' | 'medium' | 'high';
}
