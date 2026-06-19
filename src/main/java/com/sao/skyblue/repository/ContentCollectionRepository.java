package com.sao.skyblue.repository;

import com.sao.skyblue.model.Content;
import com.sao.skyblue.model.Status;
import com.sao.skyblue.model.Type;
import org.springframework.context.annotation.Bean;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static jdk.javadoc.internal.doclets.formats.html.markup.HtmlStyle.title;
import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

public class ContentCollectionRepository {

    private final List<Content> content = new ArrayList<>();
    public ContentCollectionRepository()  {
    }

    public List<Content> findAll() {
        return content;
    }

    public Optional<Content> findById(Integer id) {
        return content.stream().filter(content -> content.id().equals(id)).findFirst();
    }

    private void init() {
        Content c = new Content(id:1,
                 title:"My First Blog Post",
                 //desc:"My first blog post",
                 Status.IDEA,
                 Type.ARTICLE,
                 LocalDateTime.now(),
                 //dateUpdated null,
                 //url;"");

    }
}
