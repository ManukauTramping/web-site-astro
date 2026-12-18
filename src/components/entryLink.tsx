import React from "react"
import { ContactContentTypeId, PageContentTypeId } from "../lib/contentful.ts";
import type {Entry} from "contentful";

interface Props {
  entry: Entry,
}

const EntryLink = async ({ entry } : Props) => {
  if (entry.sys.contentType.sys.id === PageContentTypeId) {
    const url = entry.fields.slug === '/'
      ? 'index'
      : entry.fields.slug?.toString() ?? '';
    const name = entry.fields.name?.toString();
    return <a href={`/${url}`} key={url} className={'link-color'}>{name}</a>;
  }

  if (entry.sys.contentType.sys.id === ContactContentTypeId) {
    return (
      <span>
        <b>{entry.fields.name?.toString()}</b> - {entry.fields.phoneNumber?.toString()}
      </span>
    );
  }

  return <></>;
}

export default EntryLink;
